import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, ChevronLeft, ChevronRight, Lock, ExternalLink, Award } from './GoogleIcons';
import { Button } from '@/components/ui/button';
import { api, safeUrl } from '@/lib/wordpress/client';
import type { Enrollment, CourseProgress, Curriculum, CalendarEvent, Certificate, Notification, Student } from '@/lib/wordpress/types';
import { useAcademyAuth } from './AuthContext';
import { DataState } from './Shared';
import { WorkspaceHeading } from './Workspace';

function useEnrollments() {
  const { student } = useAcademyAuth();
  return useQuery({ queryKey: ['enrollments', student?.id], queryFn: () => api.request<Enrollment[]>(`/students/${student?.id}/enrollments?per_page=100`), enabled: !!student, retry: false });
}
function ProgressRows() {
  const query = useQuery({ queryKey: ['progress'], queryFn: () => api.request<(CourseProgress & { title?: string })[]>('/progress'), retry: false });
  return query.data?.data.length ? <div className="divide-y divide-border">{query.data.data.map(item => <div className="py-6" key={item.course_id}><div className="flex justify-between gap-4 mb-3"><Link className="font-semibold text-sm" to={`/espace-etudiant/formations/${item.course_id}`}>{item.title || `Formation ${item.course_id}`}</Link><span className="text-sm text-primary">{Number(item.percentage).toFixed(0)} %</span></div><progress className="academy-progress" value={Number(item.percentage)} max={100} aria-label={`Progression de ${item.title || 'la formation'}`} /><p className="text-xs text-muted-foreground mt-3">{item.completed_lessons ?? 0} / {item.total_lessons ?? 0} leçons terminées</p></div>)}</div> : <DataState loading={query.isPending} error={query.error} empty="Votre progression apparaîtra après le début de vos formations." retry={() => query.refetch()} />;
}
export function StudentDashboard() {
  const { student } = useAcademyAuth();
  const enrollments = useEnrollments();
  return <><WorkspaceHeading title={`Bienvenue, ${student?.first_name || student?.display_name || 'cher étudiant'} !`} description="Un nouveau jour, une nouvelle occasion d’apprendre." /><div className="border-y border-border py-7 flex flex-wrap gap-6 items-center justify-between"><div><p className="text-sm text-muted-foreground">Votre parcours</p><h2 className="text-xl mt-2">Mes formations</h2>{enrollments.data && <p className="text-sm mt-3">{enrollments.data.meta?.total ?? enrollments.data.data.length} inscription(s)</p>}</div><Button asChild><Link to="/espace-etudiant/formations">Reprendre mon apprentissage <ArrowRight /></Link></Button></div>{enrollments.error && <DataState error={enrollments.error} retry={() => enrollments.refetch()} />}<h2 className="text-xl mt-10 mb-4">Mes avancées</h2><ProgressRows /></>;
}
export function StudentCourses() {
  const query = useEnrollments();
  return <><WorkspaceHeading title="Mes formations" description="Votre parcours, une formation à la fois." />{query.data?.data.length ? <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">{query.data.data.map(item => <article key={item.id} className="border border-border rounded-lg bg-card p-6 min-w-0"><BookOpen className="text-primary mb-5" /><h2 className="text-lg break-words">{item.course_title || `Formation ${item.course_id}`}</h2><p className="text-xs text-muted-foreground mt-3">Inscription : {item.status}</p><Button asChild variant="outline" className="mt-6"><Link to={`/espace-etudiant/formations/${item.course_id}`}>Ouvrir la formation <ArrowRight /></Link></Button></article>)}</div> : <DataState loading={query.isPending} error={query.error} empty="Vous n’êtes inscrit à aucune formation pour le moment." retry={() => query.refetch()} />}</>;
}
export function StudentProgress() { return <><WorkspaceHeading title="Ma progression" /><ProgressRows /></>; }

function videoEmbed(value?: string | null) {
  const safe = safeUrl(value); if (!safe) return undefined;
  const url = new URL(safe);
  const id = url.hostname === 'youtu.be' ? url.pathname.slice(1) : ['youtube.com', 'www.youtube.com'].includes(url.hostname) ? url.searchParams.get('v') || url.pathname.match(/^\/embed\/([^/]+)$/)?.[1] : undefined;
  if (id && /^[\w-]{11}$/.test(id)) return `https://www.youtube-nocookie.com/embed/${id}`;
  if (['vimeo.com', 'www.vimeo.com'].includes(url.hostname) && /^\/\d+$/.test(url.pathname)) return `https://player.vimeo.com/video${url.pathname}`;
  return undefined;
}
function formatAvailability(value: string) {
  const text = value.includes(' ') ? value.replace(' ', 'T') : value;
  const date = new Date(/[zZ]|[+-]\d{2}:\d{2}$/.test(text) ? text : `${text}Z`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString('fr-FR');
}
export function StudentCourseReader() {
  const { id } = useParams(); const cache = useQueryClient();
  const [selected, setSelected] = useState<number | null>(null); const [busy, setBusy] = useState(false); const [error, setError] = useState('');
  const query = useQuery({ queryKey: ['student-curriculum', id], queryFn: () => api.request<Curriculum>(`/courses/${id}/curriculum`), retry: false });
  const lessons = query.data?.data.modules.flatMap(m => m.chapters.flatMap(ch => ch.lessons)) || [];
  const lesson = lessons.find(l => l.id === selected) || lessons.find(l => l.progress_status !== 'locked');
  const resources = useQuery({ queryKey: ['resources', lesson?.id], queryFn: () => api.request<NonNullable<typeof lesson>['resources']>(`/lessons/${lesson?.id}/resources`), enabled: !!lesson && lesson.progress_status !== 'locked', retry: false });
  const video = safeUrl(lesson?.video?.url || lesson?.video_url); const embed = videoEmbed(video);
  async function record(action: 'start' | 'complete') {
    if (!lesson) return; setBusy(true); setError('');
    try { await api.request(`/lessons/${lesson.id}/${action}`, { method: 'POST', body: '{}' }); await cache.invalidateQueries({ queryKey: ['student-curriculum', id] }); await cache.invalidateQueries({ queryKey: ['progress'] }); }
    catch (err) { setError(err instanceof Error ? err.message : 'Enregistrement impossible.'); } finally { setBusy(false); }
  }
  return <><WorkspaceHeading title="Ma formation" /><Button asChild variant="link" className="px-0 mb-6"><Link to="/espace-etudiant/formations"><ChevronLeft /> Mes formations</Link></Button>{query.data ? <div className="grid xl:grid-cols-[250px_minmax(0,1fr)] gap-8"><nav aria-label="Leçons" className="space-y-2">{query.data.data.modules.map(m => <div key={m.id}><h2 className="text-sm font-semibold py-4">{m.title}</h2>{m.chapters.map(ch => <div key={ch.id}><h3 className="text-xs text-muted-foreground py-2">{ch.title}</h3>{ch.lessons.map(l => <Button key={l.id} variant={lesson?.id === l.id ? 'secondary' : 'ghost'} disabled={l.progress_status === 'locked'} className="w-full justify-start h-auto min-h-11 text-left whitespace-normal" onClick={() => { setSelected(l.id); setError(''); }}>{l.progress_status === 'locked' ? <Lock /> : l.progress_status === 'completed' ? <Check /> : <BookOpen />}<span>{l.title}{l.access_status === 'scheduled' && l.available_at && <small className="block text-xs text-muted-foreground">Disponible le {formatAvailability(l.available_at)}</small>}</span></Button>)}</div>)}</div>)}</nav><section className="min-w-0">{lesson ? <><h2 className="text-2xl mb-6">{lesson.title}</h2>{embed ? <iframe className="w-full aspect-video rounded-lg" title={lesson.title} src={embed} allow="fullscreen; picture-in-picture" allowFullScreen /> : video && /\.(mp4|webm|ogg)(\?|$)/i.test(video) ? <video className="w-full aspect-video bg-muted" controls src={video} /> : video ? <Button asChild variant="outline"><a href={video} target="_blank" rel="noreferrer">Voir la vidéo <ExternalLink /></a></Button> : null}<div className="academy-rich-editor-view leading-8 my-7 text-sm" dangerouslySetInnerHTML={{ __html: lesson.content || '' }} />{resources.error && <DataState error={resources.error} retry={() => resources.refetch()} />}{(resources.data?.data || lesson.resources || []).map(r => { const href = safeUrl(r.attachment_url || r.external_url); return href ? <a key={r.id} className="flex items-center gap-2 text-primary text-sm py-3 break-all" href={href} target="_blank" rel="noreferrer"><ExternalLink size={16} />{r.title}</a> : null; })}{lesson.quizzes?.map(q => <Button key={q.id} asChild variant="outline" className="mt-4 mr-3"><Link to={`/espace-etudiant/evaluations/${q.id}`}>{q.title} <ArrowRight /></Link></Button>)}<div className="border-t border-border pt-6 mt-8 flex flex-wrap gap-3"><Button variant="outline" disabled={busy || lesson.progress_status === 'completed' || lesson.progress_status === 'in_progress'} onClick={() => record('start')}>Commencer la leçon</Button><Button disabled={busy || lesson.progress_status === 'completed'} onClick={() => record('complete')}><Check />{lesson.progress_status === 'completed' ? 'Leçon terminée' : busy ? 'Enregistrement…' : 'Terminer la leçon'}</Button></div>{error && <p role="alert" className="text-destructive text-sm mt-4">{error}</p>}</> : <DataState empty="Aucune leçon disponible pour le moment." />}</section></div> : <DataState loading={query.isPending} error={query.error} retry={() => query.refetch()} />}</>;
}
export function StudentCalendar() {
  const [joiningSession, setJoiningSession] = useState<number | null>(null);
  const [joinError, setJoinError] = useState('');
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const from = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}-01`;
  const to = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}-${new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()}`;
  const query = useQuery({ queryKey: ['calendar', from, to], queryFn: () => api.request<CalendarEvent[]>(`/calendar?from=${from}&to=${to}`), retry: false });
  async function joinSession(sessionId: number) {
    const popup = window.open('about:blank', '_blank');
    if (!popup) {
      setJoinError('Autorisez les fenêtres pop-up pour ouvrir la visioconférence, puis réessayez.');
      return;
    }

    popup.opener = null;
    setJoiningSession(sessionId);
    setJoinError('');
    try {
      const result = await api.request<{ joined: boolean; join_url?: string | null }>(
        `/live-sessions/${sessionId}/join`,
        { method: 'POST', body: '{}' },
      );
      const joinUrl = safeUrl(result.data.join_url);
      if (!result.data.joined || !joinUrl) {
        throw new Error('Le lien de participation à cette conférence est indisponible.');
      }
      popup.location.replace(joinUrl);
    } catch (error) {
      popup.close();
      setJoinError(error instanceof Error ? error.message : 'La conférence ne peut pas être ouverte.');
    } finally {
      setJoiningSession(null);
    }
  }

  return <>
    <WorkspaceHeading title="Calendrier" />
    <div className="flex items-center justify-between gap-3 mb-8">
      <Button variant="outline" size="icon" aria-label="Mois précédent" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}><ChevronLeft /></Button>
      <h2 className="text-lg text-center">{month.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</h2>
      <Button variant="outline" size="icon" aria-label="Mois suivant" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}><ChevronRight /></Button>
    </div>
    {joinError && <p role="alert" className="text-sm text-destructive mb-5">{joinError}</p>}
    {query.data?.data.length ? <div className="divide-y divide-border">{query.data.data.map(event => {
      const joinUrl = safeUrl(event.join_url);
      return <article key={event.id} className="py-6">
        <p className="text-xs text-primary mb-3">{event.starts_at} → {event.ends_at} · {event.timezone}</p>
        <h3 className="text-xl">{event.title}</h3>
        <p className="text-sm text-muted-foreground mt-3">{event.description}</p>
        <div className="flex flex-wrap gap-3 mt-4">
          <Button asChild variant="outline"><Link to={`/espace-etudiant/formations/${event.course_id}`}>Voir la formation <ArrowRight /></Link></Button>
          {joinUrl && <Button disabled={joiningSession !== null} onClick={() => void joinSession(event.id)}>
            {joiningSession === event.id ? 'Ouverture…' : 'Rejoindre la conférence'} <ExternalLink />
          </Button>}
        </div>
      </article>;
    })}</div> : <DataState loading={query.isPending} error={query.error} empty="Aucune séance prévue ce mois-ci." retry={() => query.refetch()} />}
  </>;
}
export function StudentCertificates() {
  const query = useQuery({ queryKey: ['certificates'], queryFn: () => api.request<Certificate[]>('/certificates?per_page=100'), retry: false });
  return <><WorkspaceHeading title="Mes certificats" />{query.data?.data.length ? <div className="grid sm:grid-cols-2 gap-5">{query.data.data.map(c => <article key={c.id} className="border border-border rounded-lg p-6 bg-card"><Award className="text-primary mb-5" /><h2 className="text-lg">{c.certificate_number || `Certificat ${c.id}`}</h2><p className="text-sm mt-3 text-muted-foreground">{c.status} {c.issued_at && `· ${c.issued_at}`}</p><Button asChild variant="outline" className="mt-5"><Link to={`/certificats/verifier${c.verification_code ? `?code=${encodeURIComponent(c.verification_code)}` : ''}`}>Vérifier <ArrowRight /></Link></Button></article>)}</div> : <DataState loading={query.isPending} error={query.error} empty="Aucun certificat délivré pour le moment." retry={() => query.refetch()} />}</>;
}
export function StudentNotifications() {
  const cache = useQueryClient(); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const query = useQuery({ queryKey: ['notifications'], queryFn: () => api.request<Notification[]>('/notifications?per_page=100'), retry: false });
  async function read(id: number) { setBusy(true); setError(''); try { await api.request(`/notifications/${id}/read`, { method: 'POST', body: '{}' }); await cache.invalidateQueries({ queryKey: ['notifications'] }); } catch (err) { setError(err instanceof Error ? err.message : 'Action indisponible.'); } finally { setBusy(false); } }
  return <><WorkspaceHeading title="Notifications" />{error && <p role="alert" className="text-destructive">{error}</p>}{query.data?.data.length ? <div className="divide-y divide-border">{query.data.data.map(n => <article key={n.id} className="py-6"><h2 className="text-lg">{n.title}</h2><p className="text-sm text-muted-foreground mt-3">{n.message}</p><p className="text-xs text-muted-foreground mt-3">{n.created_at}</p>{!n.read_at && <Button variant="outline" className="mt-4" disabled={busy} onClick={() => read(n.id)}><Check /> Marquer comme lu</Button>}</article>)}</div> : <DataState loading={query.isPending} error={query.error} empty="Aucune notification pour le moment." retry={() => query.refetch()} />}</>;
}
export function StudentProfile() {
  const { refreshProfile } = useAcademyAuth();
  const [busy, setBusy] = useState(false); const [message, setMessage] = useState(''); const [error, setError] = useState('');
  const query = useQuery({ queryKey: ['profile'], queryFn: () => api.request<Student>('/students/me'), retry: false });
  return <><WorkspaceHeading title="Mon profil" />{query.data ? <form className="max-w-2xl grid sm:grid-cols-2 gap-5" onSubmit={async e => { e.preventDefault(); setBusy(true); setError(''); setMessage(''); const values = Object.fromEntries(new FormData(e.currentTarget)); try { await api.request('/students/profile', { method: 'PATCH', body: JSON.stringify(values) }); await query.refetch(); await refreshProfile(); setMessage('Votre profil a été enregistré.'); } catch (err) { setError(err instanceof Error ? err.message : 'Enregistrement impossible.'); } finally { setBusy(false); } }}>{(['first_name', 'last_name', 'other_names', 'phone', 'country', 'city'] as const).map((name, i) => <label className="academy-field" key={name}>{['Prénom', 'Nom', 'Autres noms', 'Téléphone', 'Pays', 'Ville'][i]}<input className="academy-input" name={name} defaultValue={query.data.data[name] || ''} /></label>)}<p className="sm:col-span-2 text-sm text-muted-foreground">{query.data.data.email}</p><Button disabled={busy}>{busy ? 'Enregistrement…' : 'Enregistrer mon profil'}</Button>{error && <p role="alert" className="text-destructive text-sm sm:col-span-2">{error}</p>}{message && <p role="status" className="text-primary text-sm sm:col-span-2">{message}</p>}</form> : <DataState loading={query.isPending} error={query.error} retry={() => query.refetch()} />}</>;
}