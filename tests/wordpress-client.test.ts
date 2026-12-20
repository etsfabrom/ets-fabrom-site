import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { WordPressClient, WordPressError } from '../src/lib/wordpress/client';

const originalFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = originalFetch; });

test('a blocked profile request rejects instead of finalizing login', async () => {
  globalThis.fetch = async () => { throw new TypeError('Failed to fetch'); };
  const client = new WordPressClient('https://oredytech.com/wp-json/oredy-class/v1');
  await assert.rejects(client.request('/auth/me'), (error: unknown) => {
    assert.ok(error instanceof WordPressError);
    assert.equal(error.status, 0);
    assert.equal(error.code, 'profile_network_error');
    assert.match(error.message, /Authorization/);
    return true;
  });
});

test('profile requests keep bearer authentication out of the URL and body', async () => {
  globalThis.fetch = async (url, options) => {
    assert.equal(url, 'https://oredytech.com/wp-json/oredy-class/v1/auth/me');
    assert.equal(new Headers(options?.headers).get('Authorization'), 'Bearer test-access-token');
    assert.equal(options?.body, undefined);
    return new Response(JSON.stringify({ success: true, data: { id: 12 } }), {
      headers: { 'Content-Type': 'application/json' },
    });
  };
  const client = new WordPressClient('https://oredytech.com/wp-json/oredy-class/v1');
  client.setTokens({ access_token: 'test-access-token', refresh_token: 'test-refresh-token', expires_in: 900, token_type: 'Bearer' });
  const result = await client.request<{ id: number }>('/auth/me');
  assert.equal(result.data.id, 12);
});

test('media uploads use the WordPress media endpoint with bearer authentication', async () => {
  const file = new File([new Uint8Array([1, 2, 3])], 'lesson-image.png', { type: 'image/png' });
  globalThis.fetch = async (url, options) => {
    assert.equal(url, 'https://oredytech.com/wp-json/wp/v2/media');
    assert.equal(options?.method, 'POST');
    assert.equal(new Headers(options?.headers).get('Authorization'), 'Bearer test-access-token');
    assert.equal(new Headers(options?.headers).has('Content-Type'), false);
    assert.ok(options?.body instanceof FormData);
    assert.equal((options.body.get('file') as File).name, 'lesson-image.png');
    return new Response(JSON.stringify({ id: 45, source_url: 'https://oredytech.com/wp-content/uploads/lesson-image.png' }), {
      headers: { 'Content-Type': 'application/json' },
    });
  };
  const client = new WordPressClient('https://oredytech.com/wp-json/oredy-class/v1');
  client.setTokens({ access_token: 'test-access-token', refresh_token: 'test-refresh-token', expires_in: 900 });

  const media = await client.uploadMedia(file);
  assert.deepEqual(media, { id: 45, source_url: 'https://oredytech.com/wp-content/uploads/lesson-image.png' });
});

test('media uploads refresh expired tokens and preserve errors from the retry', async () => {
  const requestedUrls: string[] = [];
  globalThis.fetch = async (url) => {
    const requestUrl = String(url);
    requestedUrls.push(requestUrl);
    if (requestUrl.endsWith('/auth/refresh')) {
      return new Response(JSON.stringify({
        success: true,
        data: { access_token: 'fresh-token', refresh_token: 'fresh-refresh', expires_in: 900 },
      }), { headers: { 'Content-Type': 'application/json' } });
    }
    if (requestedUrls.filter(item => item.endsWith('/wp/v2/media')).length === 1) {
      return new Response(JSON.stringify({ code: 'rest_not_logged_in', message: 'Unauthorized' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return new Response(JSON.stringify({ code: 'rest_upload_no_data', message: 'File too large' }), {
      status: 413,
      headers: { 'Content-Type': 'application/json' },
    });
  };
  const client = new WordPressClient('https://oredytech.com/wp-json/oredy-class/v1');
  client.setTokens({ access_token: 'expired-token', refresh_token: 'refresh-token', expires_in: 900 });
  const file = new File([new Uint8Array([1])], 'image.png', { type: 'image/png' });

  await assert.rejects(client.uploadMedia(file), (error: unknown) => {
    assert.ok(error instanceof WordPressError);
    assert.equal(error.status, 413);
    assert.equal(error.code, 'rest_upload_no_data');
    assert.equal(error.message, 'File too large');
    return true;
  });
  assert.deepEqual(requestedUrls, [
    'https://oredytech.com/wp-json/wp/v2/media',
    'https://oredytech.com/wp-json/oredy-class/v1/auth/refresh',
    'https://oredytech.com/wp-json/wp/v2/media',
  ]);
});

test('bridge sessions without refresh tokens do not request Oredy refresh tokens', async () => {
  const requestedUrls: string[] = [];
  globalThis.fetch = async (url) => {
    requestedUrls.push(String(url));
    return new Response(JSON.stringify({ success: false, code: 'rest_not_logged_in', message: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  };
  const client = new WordPressClient('https://oredytech.com/wp-json/oredy-class/v1');
  client.setTokens({
    access_token: 'bridge-jwt',
    refresh_token: null,
    expires_in: 900,
    token_type: 'Bearer',
    auth_provider: 'bridge',
  });

  await assert.rejects(client.request('/auth/me'), /session a expiré/i);
  assert.deepEqual(requestedUrls, ['https://oredytech.com/wp-json/oredy-class/v1/auth/me']);
});

test('bridge refresh tokens are sent to the bridge refresh handler', async () => {
  const requests: Array<{ url: string; body: string | undefined }> = [];
  globalThis.fetch = async (url, options) => {
    requests.push({ url: String(url), body: options?.body as string | undefined });
    if (String(url).endsWith('/auth/refresh')) {
      return new Response(JSON.stringify({
        success: true,
        data: {
          access_token: 'new-bridge-jwt',
          refresh_token: 'new-bridge-refresh',
          expires_in: 900,
          auth_provider: 'bridge',
        },
      }), { headers: { 'Content-Type': 'application/json' } });
    }
    if (requests.length === 1) {
      return new Response(JSON.stringify({ success: false, code: 'rest_not_logged_in', message: 'Unauthorized' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return new Response(JSON.stringify({ success: true, data: { id: 12 } }), {
      headers: { 'Content-Type': 'application/json' },
    });
  };
  const client = new WordPressClient('https://oredytech.com/wp-json/oredy-class/v1');
  client.setTokens({
    access_token: 'bridge-jwt',
    refresh_token: 'bridge-refresh-token',
    expires_in: 900,
    auth_provider: 'bridge',
  });

  const result = await client.request<{ id: number }>('/auth/me');
  assert.equal(result.data.id, 12);
  assert.deepEqual(JSON.parse(requests[1].body || '{}'), {
    refresh_token: 'bridge-refresh-token',
    auth_provider: 'bridge',
  });
  assert.equal(requests[2].url, 'https://oredytech.com/wp-json/oredy-class/v1/auth/me');
});