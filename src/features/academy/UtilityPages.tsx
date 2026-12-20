import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ShieldCheck, BookOpen } from './GoogleIcons';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/wordpress/client';
import { AcademyLayout, PageHeading, usePageTitle } from './Shared';
import { WorkspaceHeading } from './Workspace';

export function NotFoundPage() {
  usePageTitle('Page introuvable');
  return <AcademyLayout><div className="academy-container py-24 text-center"><p className="academy-eyebrow">404</p><h1 className="text-3xl mb-5">Ce chemin ne mène plus à une page.</h1><p className="text-muted-foreground mb-8">Reprenez votre parcours depuis l’accueil.</p><Button asChild><Link to="/">Retour à l’accueil <ArrowRight /></Link></Button></div></AcademyLayout>;
}

export function CertificateVerificationPage() {
  usePageTitle('Vérifier un certificat');
  const [params] = useSearchParams();
  const [code, setCode] = useState(params.get('code') || '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  return <AcademyLayout><PageHeading eyebrow="CERTIFICATION" title="Vérifier un certificat." description="L’authenticité est confirmée par le registre de l’académie." /><div className="academy-container py-14"><form className="max-w-lg space-y-5" onSubmit={async e => { e.preventDefault(); setBusy(true); setError(''); setResult(null); try { const response = await api.request<Record<string, unknown>>(`/certificates/verify/${encodeURIComponent(code.trim())}`, {}, false); setResult(response.data); } catch (err) { setError(err instanceof Error ? err.message : 'Vérification indisponible.'); } finally { setBusy(false); } }}><label className="academy-field">Code de vérification<input className="academy-input" value={code} onChange={e => setCode(e.target.value)} pattern="[A-Za-z0-9_-]+" required /></label><Button disabled={busy}><ShieldCheck />{busy ? 'Vérification…' : 'Vérifier le certificat'}</Button>{error && <p role="alert" className="text-destructive text-sm">{error}</p>}{result && <div role="status" className="border-t border-border pt-5"><h2 className="text-lg mb-4">Réponse du registre</h2>{['status', 'certificate_number', 'issued_at', 'course_title', 'student_name'].map(key => result[key] != null && <p key={key} className="text-sm py-1">{({ status: 'Statut', certificate_number: 'Numéro', issued_at: 'Date', course_title: 'Formation', student_name: 'Titulaire' } as Record<string, string>)[key]} : {String(result[key])}</p>)}</div>}</form></div></AcademyLayout>;
}

export function UnsupportedStudentPage({ title, description }: { title: string; description: string }) {
  return <><WorkspaceHeading title={title} /><div className="border-y border-border py-10"><BookOpen className="text-primary mb-5" size={28} /><h2 className="text-xl mb-4">Ce service n’est pas encore disponible.</h2><p className="max-w-xl text-muted-foreground text-sm leading-7">{description}</p><Button asChild variant="outline" className="mt-7"><Link to="/espace-etudiant/formations">Retrouver mes formations <ArrowRight /></Link></Button></div></>;
}