import type { Envelope, Tokens } from './types';
import { wordpressUrls } from './config';
export class WordPressError extends Error {
  constructor(message: string, public status: number, public code = 'network_error') { super(message); }
}
export function normalizeApiUrl(value: string): string {
  return wordpressUrls(value).apiUrl;
}
export class WordPressClient {
  private tokens: Tokens | null = null;
  private refreshing: Promise<void> | null = null;
  onExpired?: () => void;
  constructor(private baseUrl: string) {}
  setTokens(tokens: Tokens | null) { this.tokens = tokens; }
  async uploadMedia(file: File): Promise<{ id: number; source_url: string }> {
    const formData = new FormData();
    formData.append('file', file, file.name);
    return this.uploadMediaRequest(formData, true);
  }
  private async uploadMediaRequest(formData: FormData, retry: boolean): Promise<{ id: number; source_url: string }> {
    const apiRoot = this.baseUrl.replace(/\/oredy-class\/v1\/?$/, '');
    if (apiRoot === this.baseUrl) {
      throw new WordPressError('L’adresse de l’API WordPress ne permet pas l’envoi de médias.', 0);
    }

    const headers = new Headers({ Accept: 'application/json' });
    if (this.tokens) headers.set('Authorization', `Bearer ${this.tokens.access_token}`);
    let response: Response;
    try {
      response = await fetch(`${apiRoot}/wp/v2/media`, {
        method: 'POST',
        body: formData,
        headers,
        signal: AbortSignal.timeout(60000),
      });
    } catch (error) {
      const message = error instanceof DOMException && error.name === 'TimeoutError'
        ? 'L’envoi du média a expiré.'
        : 'Le navigateur n’a pas pu envoyer le média au serveur WordPress.';
      throw new WordPressError(message, 0);
    }

    if (response.status === 401 && this.tokens && retry) {
      try {
        this.refreshing ??= this.refresh().finally(() => { this.refreshing = null; });
        await this.refreshing;
      } catch {
        this.tokens = null;
        this.onExpired?.();
        throw new WordPressError('Votre session a expiré. Veuillez vous reconnecter.', 401);
      }
      return this.uploadMediaRequest(formData, false);
    }

    let body: Record<string, unknown>;
    try {
      body = await response.json() as Record<string, unknown>;
    } catch {
      throw new WordPressError('WordPress a renvoyé une réponse inattendue pendant l’envoi du média.', response.status);
    }
    if (!response.ok) {
      throw new WordPressError(
        typeof body.message === 'string' ? body.message : 'Le média n’a pas pu être envoyé.',
        response.status,
        typeof body.code === 'string' ? body.code : 'media_upload_failed',
      );
    }
    if (typeof body.id !== 'number' || typeof body.source_url !== 'string') {
      throw new WordPressError('WordPress n’a pas renvoyé les informations du média envoyé.', response.status);
    }
    return { id: body.id, source_url: body.source_url };
  }
  private async refresh() {
    if (!this.tokens?.refresh_token) throw new WordPressError('Votre session a expiré. Veuillez vous reconnecter.', 401);
    const result = await this.request<Tokens>('/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ refresh_token: this.tokens.refresh_token, auth_provider: this.tokens.auth_provider || 'oredy' }),
    }, false, false);
    this.tokens = result.data;
  }
  async request<T>(path: string, options: RequestInit = {}, authenticated = true, retry = true): Promise<Envelope<T>> {
    let response: Response;
    const headers = new Headers(options.headers);
    headers.set('Accept', 'application/json');
    if (options.body && !(options.body instanceof FormData)) headers.set('Content-Type', 'application/json');
    if (authenticated && this.tokens) headers.set('Authorization', `Bearer ${this.tokens.access_token}`);
    try {
      response = await fetch(`${this.baseUrl}${path}`, {
        ...options, signal: options.signal ?? AbortSignal.timeout(15000),
        headers,
      });
    } catch (error) {
      if (authenticated && path === '/auth/me') {
        const cause = error instanceof DOMException && error.name === 'TimeoutError'
          ? 'La requête a expiré.'
          : 'Le navigateur n’a pas pu lire la réponse du serveur.';
        throw new WordPressError(
          `${cause} Vérifiez que l’origine de ce site est autorisée dans Oredy Class et que la réponse OPTIONS autorise l’en-tête « Authorization » dans Access-Control-Allow-Headers. Votre connexion n’a pas pu être finalisée. Si le problème persiste, contactez formation@oredytech.com.`,
          0,
          'profile_network_error',
        );
      }
      const cause = error instanceof DOMException && error.name === 'TimeoutError'
        ? 'La requête a expiré.'
        : 'Le navigateur n’a pas pu joindre le serveur WordPress (réseau ou politique CORS).';
      throw new WordPressError(
        `${cause} Vérifiez que l’origine de cette SPA est autorisée dans les paramètres CORS d’Oredy Class, puis réessayez.`,
        0,
        'api_network_error',
      );
    }
    if (response.status === 401 && authenticated && this.tokens && retry) {
      try {
        this.refreshing ??= this.refresh().finally(() => { this.refreshing = null; });
        await this.refreshing;
        return this.request<T>(path, options, authenticated, false);
      } catch { this.tokens = null; this.onExpired?.(); throw new WordPressError('Votre session a expiré. Veuillez vous reconnecter.', 401); }
    }
    let body: Envelope<T>;
    try { body = await response.json(); } catch { throw new WordPressError('Le service a renvoyé une réponse inattendue.', response.status); }
    if (!response.ok || body.success !== true) {
      if (response.status === 401 && authenticated) { this.tokens = null; this.onExpired?.(); }
      throw new WordPressError(body.message || 'Cette action est momentanément indisponible.', response.status, body.code);
    }
    return body;
  }
  async logout() {
    try {
      if (this.tokens) await this.request('/auth/logout', {
        method: 'POST',
        body: JSON.stringify({
          refresh_token: this.tokens.refresh_token,
          auth_provider: this.tokens.auth_provider || 'oredy',
        }),
      });
    }
    finally { this.tokens = null; }
  }
}
const urls = wordpressUrls(import.meta.env?.VITE_WORDPRESS_API_URL || undefined);
export const wordpressAdminUrl = urls.adminUrl;
export const api = new WordPressClient(urls.apiUrl);
export function safeUrl(value?: string | null): string | undefined {
  if (!value) return undefined;
  try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? url.href : undefined; } catch { return undefined; }
}
