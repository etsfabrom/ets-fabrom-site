import { lazy, Suspense, useEffect, useRef, useState, type ComponentType, type FormEvent } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, CalendarDays, Clock3, CreditCard, ExternalLink, LayoutDashboard, MonitorPlay, UsersRound } from './GoogleIcons';
import { Button } from '@/components/ui/button';
import { api, safeUrl, WordPressError } from '@/lib/wordpress/client';
import type { Chapter, Course, CourseStudent, Curriculum, InstructorOverview, InstructorSession } from '@/lib/wordpress/types';
import { InstructorHeading } from './Workspace';
import { toast } from 'sonner';
import type { RichTextEditorProps } from './RichTextEditor';

const RichTextEditorContent = lazy(() => import('./RichTextEditor'));

function useInstructorCourses() {
  return useQuery({
    queryKey: ['instructor-courses'],
    queryFn: () => api.request<Course[]>('/courses?manage=1&per_page=100'),
    retry: false,
  });
}

function courseStatus(status?: string) {
  if (status === 'published') return 'Publiée';
  if (status === 'pending') return 'En validation';
  return 'Brouillon';
}

const EMPTY_MODULES: Curriculum['modules'] = [];
const EMPTY_CHAPTERS: Curriculum['modules'][number]['chapters'] = [];

function enrollmentStatus(status: string) {
  return ({ active: 'Actif', completed: 'Terminé', pending: 'En attente', cancelled: 'Annulé' } as Record<string, string>)[status] || status;
}

function paymentStatus(status: string | null, courseType?: string) {
  if (!status) return courseType === 'free' ? 'Sans frais' : 'Aucun paiement';
  return ({
    paid: 'Payé',
    pending: 'En attente',
    creating: 'En création',
    failed: 'Échoué',
    cancelled: 'Annulé',
    canceled: 'Annulé',
    refunded: 'Remboursé',
  } as Record<string, string>)[status] || status;
}

function formatPayment(amount: number | null, currency: string | null) {
  if (amount === null || !currency) return '—';
  const zeroDecimal = ['CDF', 'XAF', 'XOF', 'GNF', 'UGX', 'RWF', 'MGA'].includes(currency.toUpperCase());
  try {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: currency.toUpperCase() })
      .format(amount / (zeroDecimal ? 1 : 100));
  } catch {
    return `${amount} ${currency.toUpperCase()}`;
  }
}

function QueryError({ error, retry }: { error: unknown; retry: () => void }) {
  return <div className="border border-destructive/30 bg-destructive/5 p-5 rounded-lg" role="alert">
    <p className="text-sm text-destructive">{error instanceof Error ? error.message : 'Le service est momentanément indisponible.'}</p>
    <Button variant="outline" className="mt-4" onClick={retry}>Réessayer</Button>
  </div>;
}

export function TeacherDashboard() {
  const query = useQuery({
    queryKey: ['instructor-overview'],
    queryFn: () => api.request<InstructorOverview>('/instructor/overview'),
    retry: false,
  });
  const overview = query.data?.data;
  const stats = overview?.stats;
  const cards: { Icon: ComponentType<{ className?: string; size?: number }>; label: string; value: string | number; to: string }[] = [
    { Icon: BookOpen, label: 'Mes formations', value: stats?.total_courses ?? 0, to: '/espace-formateur/formations' },
    { Icon: UsersRound, label: 'Apprenants inscrits', value: stats?.students ?? 0, to: '/espace-formateur/apprenants' },
    { Icon: CreditCard, label: 'Inscriptions', value: stats?.total_enrollments ?? 0, to: '/espace-formateur/apprenants' },
    { Icon: LayoutDashboard, label: 'Progression moyenne', value: `${stats?.average_progress ?? 0} %`, to: '/espace-formateur/apprenants' },
  ];
  return <>
    <InstructorHeading title="Tableau de bord" description="Suivez vos formations, vos apprenants et vos prochaines conférences." />
    {query.error ? <QueryError error={query.error} retry={() => query.refetch()} /> : query.isPending ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 animate-pulse">{[1, 2, 3, 4].map(item => <div key={item} className="h-28 rounded-lg bg-muted" />)}</div> : <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ Icon, label, value, to }) => <Link key={label} to={to} className="border border-border rounded-lg bg-card p-5 hover:border-primary/50 transition-colors">
          <div className="flex items-center justify-between gap-3"><span className="text-sm text-muted-foreground">{label}</span><Icon className="text-primary" size={20} /></div>
          <p className="text-2xl font-semibold mt-4">{value}</p>
        </Link>)}
      </div>
      <div className="grid xl:grid-cols-2 gap-10 mt-12">
        <section>
          <div className="flex items-center justify-between gap-4 mb-5"><h2 className="text-xl">Inscriptions récentes</h2><Button asChild variant="link"><Link to="/espace-formateur/apprenants">Voir les apprenants <ArrowRight /></Link></Button></div>
          {overview?.recent_enrollments.length ? <div className="divide-y divide-border">{overview.recent_enrollments.map((item, index) => <article key={`${item.course_title}-${item.enrolled_at}-${index}`} className="py-4"><p className="font-semibold text-sm">{item.student_name || 'Apprenant'}</p><p className="text-sm text-muted-foreground mt-1">{item.course_title} · {enrollmentStatus(item.status)}</p><p className="text-xs text-muted-foreground mt-2">{new Date(`${item.enrolled_at.replace(' ', 'T')}Z`).toLocaleDateString('fr-FR')}</p></article>)}</div> : <p className="text-sm text-muted-foreground border-y border-border py-5">Les nouvelles inscriptions apparaîtront ici.</p>}
        </section>
        <section>
          <div className="flex items-center justify-between gap-4 mb-5"><h2 className="text-xl">Prochaines conférences</h2><Button asChild variant="link"><Link to="/espace-formateur/conferences">Gérer les conférences <ArrowRight /></Link></Button></div>
          {overview?.upcoming_sessions.length ? <div className="divide-y divide-border">{overview.upcoming_sessions.map((item, index) => <article key={`${item.title}-${item.starts_at}-${index}`} className="py-4"><p className="font-semibold text-sm">{item.title}</p><p className="text-sm text-muted-foreground mt-1">{item.course_title}</p><p className="text-xs text-muted-foreground mt-2"><Clock3 size={14} className="inline mr-1" />{new Date(`${item.starts_at.replace(' ', 'T')}Z`).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })} · {item.timezone}</p></article>)}</div> : <p className="text-sm text-muted-foreground border-y border-border py-5">Aucune conférence à venir.</p>}
        </section>
      </div>
      <div className="mt-10 border-t border-border pt-7 flex flex-wrap gap-3 text-sm text-muted-foreground">
        <span>{stats?.published_courses ?? 0} formation(s) publiée(s)</span><span>·</span><span>{stats?.draft_courses ?? 0} brouillon(s)</span><span>·</span><span>{stats?.active_enrollments ?? 0} inscription(s) active(s)</span>
      </div>
    </>}
  </>;
}

export function TeacherCourses() {
  const query = useInstructorCourses();
  return <>
    <div className="flex flex-wrap items-start justify-between gap-5">
      <InstructorHeading title="Mes formations" description="Créez vos formations et organisez leur programme pédagogique." />
      <Button asChild><Link to="/espace-formateur/formations/nouvelle">Créer une formation <ArrowRight /></Link></Button>
    </div>
    {query.error ? <QueryError error={query.error} retry={() => query.refetch()} /> : query.data?.data.length ? <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {query.data.data.map(course => {
        const cover = safeUrl(course.cover_url);
        return <article key={course.id} className="academy-instructor-course border border-border rounded-lg bg-card overflow-hidden flex flex-col">
          <div className="academy-instructor-course-cover">
            {cover
              ? <img src={cover} alt={`Image mise en avant de ${course.title}`} loading="lazy" width={640} height={360} />
              : <BookOpen size={42} />}
          </div>
          <div className="p-5 flex flex-1 flex-col">
            <h2 className="font-semibold break-words">{course.title}</h2>
            <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{course.short_description || 'Aucune description courte.'}</p>
            <p className="text-xs text-muted-foreground mt-3">{courseStatus(course.status)} · {course.course_type === 'paid' ? 'Payante' : 'Gratuite'}</p>
            <Button asChild variant="outline" className="mt-auto w-full"><Link to={`/espace-formateur/formations/${course.id}`}>Gérer la formation <ArrowRight /></Link></Button>
          </div>
        </article>;
      })}
    </div> : query.isPending ? <div className="h-36 bg-muted animate-pulse rounded-lg" /> : <div className="border-y border-border py-10"><BookOpen className="text-primary mb-4" /><h2 className="text-lg font-semibold">Vous n’avez pas encore de formation.</h2><p className="text-sm text-muted-foreground mt-2">Commencez par créer une formation en brouillon.</p><Button asChild className="mt-5"><Link to="/espace-formateur/formations/nouvelle">Créer une formation <ArrowRight /></Link></Button></div>}
  </>;
}

function RichTextEditor(props: RichTextEditorProps) {
  return <Suspense fallback={<div className="academy-field sm:col-span-2">
    <span>{props.label}</span>
    <div className="min-h-44 animate-pulse rounded-md border border-input bg-muted" style={{ minHeight: props.minHeight || 180 }} />
  </div>}>
    <RichTextEditorContent {...props} />
  </Suspense>;
}

function TeacherCourseForm({ initialCourse, onSaved }: { initialCourse?: Course; onSaved: (course: Course) => void }) {
  const cache = useQueryClient();
  const formRef = useRef<HTMLFormElement>(null);
  const [courseType, setCourseType] = useState(initialCourse?.course_type || 'free');
  const [step, setStep] = useState(0);
  const [furthestStep, setFurthestStep] = useState(0);
  const [description, setDescription] = useState(initialCourse?.description || '');
  const [objectives, setObjectives] = useState(initialCourse?.objectives || '');
  const [targetAudience, setTargetAudience] = useState(initialCourse?.target_audience || '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const steps = ['Informations générales', 'Contenu pédagogique', 'Tarification'];

  function validateStep(stepIndex: number) {
    const section = formRef.current?.querySelectorAll('section')[stepIndex];
    if (!section) return false;
    const invalidField = Array.from(section.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea'))
      .find(field => !field.checkValidity());
    if (invalidField) {
      invalidField.reportValidity();
      return false;
    }
    if (stepIndex === 1 && !description.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').trim()) {
      setError('Ajoutez la description complète de la formation pour continuer.');
      return false;
    }
    return true;
  }

  function validateRequiredContent() {
    const formData = formRef.current ? new FormData(formRef.current) : new FormData();
    if (!String(formData.get('title') || '').trim()) {
      setStep(0);
      setError('Le titre de la formation est obligatoire.');
      return false;
    }
    if (!description.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').trim()) {
      setStep(1);
      setError('Ajoutez la description complète de la formation.');
      return false;
    }
    if (courseType === 'paid' && !validateStep(2)) return false;
    return true;
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    if (!validateRequiredContent()) return;
    const form = new FormData(event.currentTarget);
    const isPaid = String(form.get('course_type')) === 'paid';
    const startsAt = String(form.get('starts_at') || '');
    const endsAt = String(form.get('ends_at') || '');
    if (startsAt && endsAt && new Date(endsAt).getTime() <= new Date(startsAt).getTime()) {
      setStep(0);
      setError('La date de fin doit être postérieure à la date de début.');
      return;
    }
    setBusy(true);
    const payload = {
      title: String(form.get('title') || ''),
      short_description: String(form.get('short_description') || ''),
      description,
      objectives,
      target_audience: targetAudience,
      intro_video_url: String(form.get('intro_video_url') || ''),
      duration_minutes: Number(form.get('duration_minutes') || 0),
      starts_at: startsAt ? datetimeLocalToIso(startsAt) : null,
      ends_at: endsAt ? datetimeLocalToIso(endsAt) : null,
      level: String(form.get('level') || 'beginner'),
      language: String(form.get('language') || 'fr'),
      course_type: isPaid ? 'paid' : 'free',
      regular_price: isPaid ? String(form.get('regular_price') || '') : '',
      sale_price: isPaid ? String(form.get('sale_price') || '') : '',
      currency_code: isPaid ? String(form.get('currency_code') || '') : '',
      ...(!initialCourse ? { status: 'draft' } : {}),
    };
    try {
      const path = initialCourse ? `/courses/${initialCourse.id}` : '/courses';
      const result = await api.request<Course>(path, {
        method: initialCourse ? 'PATCH' : 'POST',
        body: JSON.stringify(payload),
      });
      await cache.invalidateQueries({ queryKey: ['instructor-courses'] });
      await cache.invalidateQueries({ queryKey: ['instructor-overview'] });
      toast.success('Formation enregistrée.');
      onSaved(result.data);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'La formation n’a pas pu être enregistrée.');
    } finally {
      setBusy(false);
    }
  }

  function nextStep() {
    setError('');
    if (!validateStep(step)) return;
    const next = Math.min(step + 1, steps.length - 1);
    setStep(next);
    setFurthestStep(current => Math.max(current, next));
  }

  return <form ref={formRef} noValidate onSubmit={save} className="max-w-4xl">
    <div className="grid grid-cols-3 gap-2 mb-8" aria-label="Étapes de création">
      {steps.map((title, index) => <button
        type="button"
        key={title}
        disabled={index > furthestStep}
        onClick={() => setStep(index)}
        aria-current={index === step ? 'step' : undefined}
        className={`border-b-2 pb-3 text-left text-xs sm:text-sm disabled:cursor-not-allowed disabled:opacity-50 ${index === step ? 'border-primary text-primary font-semibold' : 'border-border text-muted-foreground'}`}
      >
        <span className="mr-2 inline-grid h-6 w-6 place-items-center rounded-full border">{index + 1}</span>
        {title}
      </button>)}
    </div>

    <section style={{ display: step === 0 ? 'grid' : 'none' }} className="grid sm:grid-cols-2 gap-5">
      <label className="academy-field sm:col-span-2">Titre de la formation *<input className="academy-input" name="title" defaultValue={initialCourse?.title || ''} required maxLength={255} placeholder="Ex. Initiation au marketing numérique" /></label>
      <label className="academy-field sm:col-span-2">Résumé de la formation<input className="academy-input" name="short_description" defaultValue={initialCourse?.short_description || ''} maxLength={500} placeholder="Présentez la formation en une phrase" /></label>
      <label className="academy-field sm:col-span-2">Lien de la vidéo de présentation<input className="academy-input" name="intro_video_url" type="url" placeholder="https://" defaultValue={initialCourse?.intro_video_url || ''} /></label>
      <label className="academy-field">Durée totale (minutes)<input className="academy-input" name="duration_minutes" type="number" min="0" defaultValue={initialCourse?.duration_minutes || 0} /></label>
      <label className="academy-field">Niveau<select className="academy-input" name="level" defaultValue={initialCourse?.level || 'beginner'}><option value="beginner">Débutant</option><option value="intermediate">Intermédiaire</option><option value="advanced">Avancé</option></select></label>
      <label className="academy-field sm:col-span-2">Langue<input className="academy-input" name="language" defaultValue={initialCourse?.language || 'fr'} maxLength={12} placeholder="fr" /></label>
      <label className="academy-field">Début du cours<input className="academy-input" name="starts_at" type="datetime-local" defaultValue={dateTimeLocalValue(initialCourse?.starts_at)} /><span className="text-xs text-muted-foreground">Le contenu sera accessible à partir de cette date.</span></label>
      <label className="academy-field">Fin du cours<input className="academy-input" name="ends_at" type="datetime-local" defaultValue={dateTimeLocalValue(initialCourse?.ends_at)} /><span className="text-xs text-muted-foreground">Après cette date, le contenu sera fermé aux apprenants.</span></label>
    </section>

    <section style={{ display: step === 1 ? 'grid' : 'none' }} className="grid sm:grid-cols-2 gap-6">
      <RichTextEditor value={description} onChange={setDescription} label="Description complète de la formation *" placeholder="Présentez les thèmes, la méthode et les points forts de la formation…" minHeight={220} />
      <RichTextEditor value={objectives} onChange={setObjectives} label="Objectifs pédagogiques" placeholder="Listez les compétences que les apprenants acquerront…" minHeight={180} />
      <RichTextEditor value={targetAudience} onChange={setTargetAudience} label="Public cible" placeholder="Décrivez les profils concernés et les prérequis…" minHeight={180} />
    </section>

    <section style={{ display: step === 2 ? 'grid' : 'none' }} className="grid sm:grid-cols-2 gap-5 max-w-3xl">
      <label className="academy-field sm:col-span-2">Tarification<select className="academy-input" name="course_type" value={courseType} onChange={event => setCourseType(event.target.value as 'free' | 'paid')}><option value="free">Gratuite</option><option value="paid">Payante</option></select></label>
      {courseType === 'paid' && <>
        <label className="academy-field">Prix *<input className="academy-input" name="regular_price" type="number" min="0.01" step="0.01" defaultValue={initialCourse?.regular_price || ''} required /></label>
        <label className="academy-field">Prix promotionnel (facultatif)<input className="academy-input" name="sale_price" type="number" min="0.01" step="0.01" defaultValue={initialCourse?.sale_price || ''} /></label>
        <label className="academy-field sm:col-span-2">Devise *<input className="academy-input uppercase" name="currency_code" defaultValue={initialCourse?.currency_code || 'CDF'} maxLength={3} pattern="[A-Za-z]{3}" required /></label>
      </>}
      <p className="sm:col-span-2 text-sm text-muted-foreground">Le choix du tarif ne valide pas encore la formation. Cliquez sur « Valider les informations et continuer » pour enregistrer et passer au programme pédagogique.</p>
    </section>

    {error && <p role="alert" className="text-sm text-destructive mt-6">{error}</p>}
    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
      {step > 0 && <Button type="button" variant="outline" onClick={() => setStep(current => current - 1)}>Retour</Button>}
      {step < steps.length - 1 ? <Button type="button" onClick={nextStep}>Continuer <ArrowRight /></Button> : <Button type="button" onClick={() => formRef.current?.requestSubmit()} disabled={busy}>{busy ? 'Enregistrement…' : 'Valider les informations et continuer'}</Button>}
      <p className="basis-full text-xs text-muted-foreground mt-1">La formation sera enregistrée en brouillon. Vous pourrez la soumettre à validation après avoir complété son programme.</p>
    </div>
  </form>;
}

function CreateModuleForm({ courseId, onCreated }: { courseId: number; onCreated: () => Promise<unknown> }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  return <form className="flex flex-wrap gap-3 border-b border-border py-5" onSubmit={async event => {
    event.preventDefault(); setBusy(true); setError('');
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    try {
      await api.request(`/courses/${courseId}/modules`, { method: 'POST', body: JSON.stringify({ title: form.get('title'), status: 'published' }) });
      formElement.reset();
      await onCreated();
    } catch (err) { setError(err instanceof Error ? err.message : 'Le module n’a pas pu être créé.'); }
    finally { setBusy(false); }
  }}>
    <label className="academy-field flex-1 min-w-56">Nouveau module<input className="academy-input" name="title" required maxLength={255} placeholder="Ex. Introduction" /></label>
    <Button className="self-end" disabled={busy}>{busy ? 'Ajout…' : 'Ajouter le module'}</Button>
    {error && <p role="alert" className="w-full text-sm text-destructive">{error}</p>}
  </form>;
}

function dateTimeLocalValue(value?: string | null) {
  if (!value) return '';
  const text = value.includes(' ') ? value.replace(' ', 'T') : value;
  const date = new Date(/[zZ]|[+-]\d{2}:\d{2}$/.test(text) ? text : `${text}Z`);
  return Number.isNaN(date.getTime())
    ? ''
    : new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

function UnlockSettingsFields({
  settings,
  allowManual = false,
}: {
  settings?: Pick<Chapter, 'unlock_mode' | 'available_at' | 'minimum_quiz_score'>;
  allowManual?: boolean;
}) {
  const [mode, setMode] = useState(settings?.unlock_mode || 'automatic');
  return <div className="grid gap-3 sm:col-span-2 rounded-lg border border-border p-4">
    <label className="academy-field">Condition de disponibilité
      <select className="academy-input" name="unlock_mode" value={mode} onChange={event => setMode(event.target.value)}>
        <option value="automatic">Après validation de l’élément précédent</option>
        <option value="quiz_score">Après le score minimum au quiz précédent</option>
        <option value="scheduled">À partir d’une date précise</option>
        {allowManual && <option value="manual">Déverrouillage manuel par le formateur</option>}
      </select>
    </label>
    {mode === 'quiz_score' && <label className="academy-field">Score minimum (%)
      <input className="academy-input" name="minimum_quiz_score" type="number" min="0" max="100" step="1" defaultValue={settings?.minimum_quiz_score ?? 50} required />
    </label>}
    {mode === 'scheduled' && <label className="academy-field">Date de disponibilité
      <input className="academy-input" name="available_at" type="datetime-local" defaultValue={dateTimeLocalValue(settings?.available_at)} required />
    </label>}
    <p className="text-xs text-muted-foreground">Le score est calculé sur le dernier quiz de l’élément précédent.</p>
  </div>;
}

function unlockSettingsFromForm(form: FormData) {
  const availableAt = String(form.get('available_at') || '');
  return {
    unlock_mode: String(form.get('unlock_mode') || 'automatic'),
    available_at: availableAt ? datetimeLocalToIso(availableAt) : null,
    minimum_quiz_score: Number(form.get('minimum_quiz_score') || 50),
  };
}

function unlockSummary(item: Pick<Chapter, 'unlock_mode' | 'available_at' | 'minimum_quiz_score'>) {
  if (item.unlock_mode === 'scheduled') {
    const date = item.available_at
      ? new Date(item.available_at.includes(' ') ? `${item.available_at.replace(' ', 'T')}Z` : item.available_at)
      : null;
    return date && !Number.isNaN(date.getTime())
      ? `Disponible à partir du ${date.toLocaleString('fr-FR')}`
      : 'Date de disponibilité non définie';
  }
  if (item.unlock_mode === 'quiz_score') {
    return `Quiz précédent : ${item.minimum_quiz_score ?? 50} % minimum`;
  }
  if (item.unlock_mode === 'manual') return 'Déverrouillage manuel';
  return 'Après validation de l’élément précédent';
}

function CreateChapterForm({ courseId, moduleId, onCreated }: { courseId: number; moduleId: number; onCreated: () => Promise<unknown> }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  return <form className="flex flex-wrap gap-3 mt-4" onSubmit={async event => {
    event.preventDefault(); setBusy(true); setError('');
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    try {
      await api.request(`/courses/${courseId}/modules/${moduleId}/chapters`, {
        method: 'POST',
        body: JSON.stringify({ title: form.get('title'), status: 'published', ...unlockSettingsFromForm(form) }),
      });
      formElement.reset();
      await onCreated();
    } catch (err) { setError(err instanceof Error ? err.message : 'Le chapitre n’a pas pu être créé.'); }
    finally { setBusy(false); }
  }}>
    <label className="academy-field flex-1 min-w-48">Nouveau chapitre<input className="academy-input" name="title" required maxLength={255} placeholder="Ex. Les bases" /></label>
    <UnlockSettingsFields allowManual />
    <Button variant="outline" className="self-end" disabled={busy}>{busy ? 'Ajout…' : 'Ajouter le chapitre'}</Button>
    {error && <p role="alert" className="w-full text-sm text-destructive">{error}</p>}
  </form>;
}

function CreateLessonForm({ courseId, chapterId, onCreated }: { courseId: number; chapterId: number; onCreated: () => Promise<unknown> }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [content, setContent] = useState('');
  return <details className="mt-4">
    <summary className="cursor-pointer text-sm font-medium text-primary">Ajouter une leçon ou une vidéo</summary>
    <form className="grid sm:grid-cols-2 gap-4 mt-4" onSubmit={async event => {
      event.preventDefault(); setBusy(true); setError('');
      const formElement = event.currentTarget;
      const form = new FormData(formElement);
      try {
        await api.request(`/courses/${courseId}/chapters/${chapterId}/lessons`, {
          method: 'POST',
          body: JSON.stringify({
            title: form.get('title'),
            content,
            video_url: form.get('video_url'),
            duration_minutes: Number(form.get('duration_minutes') || 0),
            status: 'published',
            ...unlockSettingsFromForm(form),
          }),
        });
        formElement.reset();
        await onCreated();
      } catch (err) { setError(err instanceof Error ? err.message : 'La leçon n’a pas pu être créée.'); }
      finally { setBusy(false); }
    }}>
      <label className="academy-field sm:col-span-2">Titre de la leçon<input className="academy-input" name="title" required maxLength={255} /></label>
      <RichTextEditor value={content} onChange={setContent} label="Contenu de la leçon" placeholder="Rédigez le cours, les consignes et les ressources…" minHeight={220} />
      <label className="academy-field sm:col-span-2">URL vidéo (YouTube, Vimeo ou hébergement externe)<input className="academy-input" type="url" name="video_url" placeholder="https://" /></label>
      <label className="academy-field">Durée (minutes)<input className="academy-input" type="number" name="duration_minutes" min="0" defaultValue="0" /></label>
      <UnlockSettingsFields />
      {error && <p role="alert" className="text-sm text-destructive sm:col-span-2">{error}</p>}
      <div className="sm:col-span-2"><Button variant="outline" disabled={busy}>{busy ? 'Enregistrement…' : 'Enregistrer la leçon'}</Button></div>
    </form>
  </details>;
}

function EditableTitle({
  courseId,
  itemId,
  title,
  kind,
  onChanged,
}: {
  courseId: number;
  itemId: number;
  title: string;
  kind: 'module' | 'chapter';
  onChanged: () => Promise<unknown>;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  return <details className="mt-3">
    <summary className="cursor-pointer text-xs text-primary">Modifier ou supprimer ce {kind === 'module' ? 'module' : 'chapitre'}</summary>
    <form className="mt-3 flex flex-wrap items-end gap-3" onSubmit={async event => {
      event.preventDefault();
      setBusy(true);
      setError('');
      const form = new FormData(event.currentTarget);
      const path = kind === 'module'
        ? `/courses/${courseId}/modules/${itemId}`
        : `/courses/${courseId}/chapters/${itemId}`;
      try {
        await api.request(path, { method: 'PATCH', body: JSON.stringify({ title: form.get('title'), status: 'published' }) });
        await onChanged();
        toast.success(`${kind === 'module' ? 'Module' : 'Chapitre'} modifié.`);
      } catch (saveError) {
        setError(saveError instanceof Error ? saveError.message : 'Modification impossible.');
      } finally {
        setBusy(false);
      }
    }}>
      <label className="academy-field flex-1 min-w-56">Titre<input className="academy-input" name="title" defaultValue={title} required maxLength={255} /></label>
      <Button size="sm" disabled={busy}>Enregistrer</Button>
      <Button type="button" size="sm" variant="destructive" disabled={busy} onClick={async () => {
        if (!window.confirm(`Supprimer définitivement ce ${kind === 'module' ? 'module' : 'chapitre'} ?`)) return;
        setBusy(true);
        setError('');
        const path = kind === 'module'
          ? `/courses/${courseId}/modules/${itemId}`
          : `/courses/${courseId}/chapters/${itemId}`;
        try {
          await api.request(path, { method: 'DELETE' });
          await onChanged();
          toast.success(`${kind === 'module' ? 'Module' : 'Chapitre'} supprimé.`);
        } catch (deleteError) {
          setError(deleteError instanceof Error ? deleteError.message : 'Suppression impossible.');
        } finally {
          setBusy(false);
        }
      }}>Supprimer</Button>
      {error && <p role="alert" className="w-full text-sm text-destructive">{error}</p>}
    </form>
  </details>;
}

function ChapterAvailabilityForm({
  courseId,
  chapter,
  onChanged,
}: {
  courseId: number;
  chapter: Chapter;
  onChanged: () => Promise<unknown>;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  return <details className="mt-3">
    <summary className="cursor-pointer text-xs text-primary">Règle de disponibilité : {unlockSummary(chapter)}</summary>
    <form className="mt-4 grid gap-4 sm:grid-cols-2" onSubmit={async event => {
      event.preventDefault();
      setBusy(true);
      setError('');
      const form = new FormData(event.currentTarget);
      try {
        await api.request(`/courses/${courseId}/chapters/${chapter.id}`, {
          method: 'PATCH',
          body: JSON.stringify(unlockSettingsFromForm(form)),
        });
        await onChanged();
        toast.success('Condition de disponibilité du chapitre enregistrée.');
      } catch (saveError) {
        setError(saveError instanceof Error ? saveError.message : 'La condition du chapitre n’a pas pu être enregistrée.');
      } finally {
        setBusy(false);
      }
    }}>
      <UnlockSettingsFields settings={chapter} allowManual />
      {error && <p role="alert" className="text-sm text-destructive sm:col-span-2">{error}</p>}
      <div className="sm:col-span-2"><Button size="sm" disabled={busy}>{busy ? 'Enregistrement…' : 'Enregistrer la disponibilité'}</Button></div>
    </form>
  </details>;
}

function EditLessonForm({
  courseId,
  lesson,
  onChanged,
}: {
  courseId: number;
  lesson: import('@/lib/wordpress/types').Lesson;
  onChanged: () => Promise<unknown>;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [content, setContent] = useState(lesson.content || '');
  return <details className="mt-3">
    <summary className="cursor-pointer text-xs text-primary">Modifier ou supprimer la leçon</summary>
    <form className="grid sm:grid-cols-2 gap-4 mt-4" onSubmit={async event => {
      event.preventDefault();
      setBusy(true);
      setError('');
      const form = new FormData(event.currentTarget);
      try {
        await api.request(`/courses/${courseId}/lessons/${lesson.id}`, {
          method: 'PATCH',
          body: JSON.stringify({
            title: form.get('title'),
            content,
            video_url: form.get('video_url'),
            duration_minutes: Number(form.get('duration_minutes') || 0),
            status: 'published',
            ...unlockSettingsFromForm(form),
          }),
        });
        await onChanged();
        toast.success('Leçon modifiée.');
      } catch (saveError) {
        setError(saveError instanceof Error ? saveError.message : 'Modification impossible.');
      } finally {
        setBusy(false);
      }
    }}>
      <label className="academy-field sm:col-span-2">Titre de la leçon<input className="academy-input" name="title" defaultValue={lesson.title} required maxLength={255} /></label>
      <RichTextEditor value={content} onChange={setContent} label="Contenu de la leçon" minHeight={220} />
      <label className="academy-field sm:col-span-2">URL vidéo<input className="academy-input" type="url" name="video_url" defaultValue={lesson.video_url || ''} placeholder="https://" /></label>
      <label className="academy-field">Durée (minutes)<input className="academy-input" type="number" name="duration_minutes" min="0" defaultValue={lesson.duration_minutes || 0} /></label>
      <p className="text-xs text-muted-foreground sm:col-span-2">Disponibilité : {unlockSummary(lesson)}</p>
      <UnlockSettingsFields settings={lesson} />
      {error && <p role="alert" className="text-sm text-destructive sm:col-span-2">{error}</p>}
      <div className="sm:col-span-2 flex flex-wrap gap-3">
        <Button size="sm" disabled={busy}>{busy ? 'Enregistrement…' : 'Enregistrer les modifications'}</Button>
        <Button type="button" size="sm" variant="destructive" disabled={busy} onClick={async () => {
          if (!window.confirm('Supprimer définitivement cette leçon ?')) return;
          setBusy(true);
          setError('');
          try {
            await api.request(`/courses/${courseId}/lessons/${lesson.id}`, { method: 'DELETE' });
            await onChanged();
            toast.success('Leçon supprimée.');
          } catch (deleteError) {
            setError(deleteError instanceof Error ? deleteError.message : 'Suppression impossible.');
          } finally {
            setBusy(false);
          }
        }}>Supprimer</Button>
      </div>
    </form>
  </details>;
}

function CurriculumManager({ courseId }: { courseId: number }) {
  const cache = useQueryClient();
  const query = useQuery({
    queryKey: ['instructor-curriculum', courseId],
    queryFn: () => api.request<Curriculum>(`/courses/${courseId}/curriculum`),
    retry: false,
  });
  const refresh = () => cache.invalidateQueries({ queryKey: ['instructor-curriculum', courseId] });
  return <section className="mt-12 border-t border-border pt-8">
    <h2 className="text-xl">Programme pédagogique</h2>
    <p className="text-sm text-muted-foreground mt-2">Organisez les modules, les chapitres et les leçons. Ajoutez un lien vidéo à chaque leçon.</p>
    <CreateModuleForm courseId={courseId} onCreated={refresh} />
    {query.error ? <QueryError error={query.error} retry={() => query.refetch()} /> : query.isPending ? <div className="h-24 bg-muted animate-pulse rounded-lg mt-5" /> : query.data?.data.modules.length ? <div className="divide-y divide-border">
      {query.data.data.modules.map(module => <article key={module.id} className="py-6">
        <h3 className="text-lg font-semibold">{module.title}</h3>
        <EditableTitle courseId={courseId} itemId={module.id} title={module.title} kind="module" onChanged={refresh} />
        <CreateChapterForm courseId={courseId} moduleId={module.id} onCreated={refresh} />
        {module.chapters.map(chapter => <section key={chapter.id} className="ml-3 sm:ml-6 mt-6 border-l-2 border-border pl-4 sm:pl-6">
          <h4 className="font-medium">{chapter.title}</h4>
          <p className="mt-1 text-xs text-muted-foreground">{unlockSummary(chapter)}</p>
          <EditableTitle courseId={courseId} itemId={chapter.id} title={chapter.title} kind="chapter" onChanged={refresh} />
          <ChapterAvailabilityForm courseId={courseId} chapter={chapter} onChanged={refresh} />
          {chapter.lessons.length ? <ul className="mt-3 space-y-3">{chapter.lessons.map(lesson => <li key={lesson.id} className="border-b border-border pb-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground"><MonitorPlay size={16} className="text-primary shrink-0" /><span>{lesson.title}</span>{lesson.video_url && <a className="text-primary" href={safeUrl(lesson.video_url)} target="_blank" rel="noreferrer" aria-label={`Ouvrir la vidéo de ${lesson.title}`}><ExternalLink size={14} /></a>}</div>
            <p className="mt-1 text-xs text-muted-foreground">{unlockSummary(lesson)}</p>
            <EditLessonForm courseId={courseId} lesson={lesson} onChanged={refresh} />
          </li>)}</ul> : <p className="text-xs text-muted-foreground mt-3">Aucune leçon dans ce chapitre.</p>}
          <CreateLessonForm courseId={courseId} chapterId={chapter.id} onCreated={refresh} />
        </section>)}
      </article>)}
    </div> : <p className="text-sm text-muted-foreground py-5">Aucun module pour le moment. Commencez par en ajouter un.</p>}
  </section>;
}

function CurriculumConferenceForm({
  courseId,
  moduleId,
  chapterId,
  lessonId,
  targetLabel,
}: {
  courseId: number;
  moduleId?: number;
  chapterId?: number;
  lessonId?: number;
  targetLabel: string;
}) {
  const cache = useQueryClient();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function scheduleConference(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const startsAt = String(form.get('starts_at') || '');
    const endsAt = String(form.get('ends_at') || '');
    if (new Date(endsAt).getTime() <= new Date(startsAt).getTime()) {
      setError('La fin doit être postérieure au début de la conférence.');
      return;
    }

    setBusy(true);
    setError('');
    try {
      await api.request<InstructorSession>('/live-sessions', {
        method: 'POST',
        body: JSON.stringify({
          course_id: courseId,
          ...(moduleId !== undefined ? { module_id: moduleId } : {}),
          ...(chapterId !== undefined ? { chapter_id: chapterId } : {}),
          ...(lessonId !== undefined ? { lesson_id: lessonId } : {}),
          title: form.get('title'),
          description: form.get('description'),
          starts_at: datetimeLocalToIso(startsAt),
          ends_at: datetimeLocalToIso(endsAt),
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
          provider: form.get('provider'),
          join_url: form.get('join_url'),
          status: 'scheduled',
        }),
      });
      formElement.reset();
      setOpen(false);
      await cache.invalidateQueries({ queryKey: ['instructor-sessions'] });
      await cache.invalidateQueries({ queryKey: ['instructor-overview'] });
      toast.success(`Conférence programmée pour ${targetLabel}.`);
    } catch (scheduleError) {
      setError(scheduleError instanceof Error ? scheduleError.message : 'La conférence n’a pas pu être programmée.');
    } finally {
      setBusy(false);
    }
  }

  return <div className="mt-3">
    <Button type="button" variant="outline" size="sm" onClick={() => { setOpen(current => !current); setError(''); }}>
      {open ? 'Annuler' : 'Programmer une conférence'} <CalendarDays />
    </Button>
    {open && <form onSubmit={scheduleConference} className="mt-4 grid gap-3 rounded-lg border border-border p-4 sm:grid-cols-2">
      <p className="text-sm text-muted-foreground sm:col-span-2">Conférence liée à {targetLabel}.</p>
      <label className="academy-field sm:col-span-2">Titre de la conférence<input className="academy-input" name="title" required maxLength={255} /></label>
      <label className="academy-field sm:col-span-2">Description<textarea className="academy-input min-h-20" name="description" /></label>
      <label className="academy-field">Début<input className="academy-input" name="starts_at" type="datetime-local" required /></label>
      <label className="academy-field">Fin<input className="academy-input" name="ends_at" type="datetime-local" required /></label>
      <label className="academy-field">Plateforme<select className="academy-input" name="provider"><option value="google_meet">Google Meet</option><option value="zoom">Zoom</option><option value="teams">Microsoft Teams</option><option value="jitsi">Jitsi</option><option value="other">Autre</option></select></label>
      <label className="academy-field">Lien de participation<input className="academy-input" name="join_url" type="url" placeholder="https://" /></label>
      {error && <p role="alert" className="text-sm text-destructive sm:col-span-2">{error}</p>}
      <div className="sm:col-span-2"><Button disabled={busy}>{busy ? 'Programmation…' : 'Confirmer la conférence'} <CalendarDays /></Button></div>
    </form>}
  </div>;
}

function CourseCompletionWizard({ course, onBackToDetails }: { course: Course; onBackToDetails: () => void }) {
  const cache = useQueryClient();
  const navigate = useNavigate();
  const curriculum = useQuery({
    queryKey: ['instructor-curriculum', course.id],
    queryFn: () => api.request<Curriculum>(`/courses/${course.id}/curriculum`),
    retry: false,
  });
  const [step, setStep] = useState(0);
  const [furthestStep, setFurthestStep] = useState(0);
  const [selectedModuleId, setSelectedModuleId] = useState('');
  const [selectedChapterId, setSelectedChapterId] = useState('');
  const [moduleTitle, setModuleTitle] = useState('');
  const [chapterTitle, setChapterTitle] = useState('');
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonContent, setLessonContent] = useState('');
  const [lessonVideoUrl, setLessonVideoUrl] = useState('');
  const [lessonDuration, setLessonDuration] = useState(0);
  const [lessonFormOpen, setLessonFormOpen] = useState(true);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverUrl, setCoverUrl] = useState(course.cover_url || '');
  const [coverPreview, setCoverPreview] = useState('');
  const coverPreviewRef = useRef('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const steps = ['Image mise en avant', 'Modules', 'Chapitres', 'Leçons', 'Publier'];
  const modules = curriculum.data?.data.modules || EMPTY_MODULES;
  const selectedModule = modules.find(module => String(module.id) === selectedModuleId);
  const chapters = selectedModule?.chapters || EMPTY_CHAPTERS;
  const selectedChapter = chapters.find(chapter => String(chapter.id) === selectedChapterId);
  const lessons = selectedChapter?.lessons || [];
  const lessonCount = modules.reduce((total, module) => total + module.chapters.reduce((chapterTotal, chapter) => chapterTotal + chapter.lessons.length, 0), 0);

  useEffect(() => {
    if (coverPreviewRef.current) URL.revokeObjectURL(coverPreviewRef.current);
    coverPreviewRef.current = coverPreview;
    return () => {
      if (coverPreviewRef.current) URL.revokeObjectURL(coverPreviewRef.current);
    };
  }, [coverPreview]);

  useEffect(() => {
    if (!modules.length) {
      setSelectedModuleId('');
      setSelectedChapterId('');
      return;
    }
    if (!modules.some(module => String(module.id) === selectedModuleId)) {
      setSelectedModuleId(String(modules[0].id));
    }
  }, [modules, selectedModuleId]);

  useEffect(() => {
    if (!chapters.some(chapter => String(chapter.id) === selectedChapterId)) {
      setSelectedChapterId(chapters.length ? String(chapters[0].id) : '');
    }
  }, [chapters, selectedChapterId]);

  async function refreshCurriculum() {
    await cache.invalidateQueries({ queryKey: ['instructor-curriculum', course.id] });
    await curriculum.refetch();
  }

  async function advance(nextStep: number) {
    setError('');
    setStep(nextStep);
    setFurthestStep(current => Math.max(current, nextStep));
  }

  async function continueFromCover() {
    setError('');
    if (coverFile) {
      setBusy(true);
      try {
        const formData = new FormData();
        formData.append('cover', coverFile);
        let coverUrlResult: string;
        try {
          const result = await api.request<{ cover_id: number; cover_url: string }>(`/courses/${course.id}/cover`, {
            method: 'POST',
            body: formData,
          });
          coverUrlResult = result.data.cover_url;
        } catch (uploadError) {
          if (!(uploadError instanceof WordPressError) || uploadError.status !== 404 || uploadError.code !== 'rest_no_route') {
            throw uploadError;
          }
          const media = await api.uploadMedia(coverFile);
          try {
            const result = await api.request<Course>(`/courses/${course.id}`, {
              method: 'PATCH',
              body: JSON.stringify({ cover_id: media.id }),
            });
            coverUrlResult = result.data.cover_url || media.source_url;
          } catch (saveError) {
            throw new Error(`L’image a été envoyée dans la médiathèque, mais n’a pas pu être associée à la formation : ${saveError instanceof Error ? saveError.message : 'erreur inconnue'}`);
          }
        }
        setCoverUrl(coverUrlResult);
        setCoverFile(null);
        setCoverPreview('');
        toast.success('Image mise en avant enregistrée.');
      } catch (uploadError) {
        setError(uploadError instanceof Error ? uploadError.message : 'L’image n’a pas pu être envoyée.');
        return;
      } finally {
        setBusy(false);
      }
    }
    await advance(1);
  }

  async function createModule(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!moduleTitle.trim()) return;
    setBusy(true);
    setError('');
    try {
      const result = await api.request<{ id: number }>(`/courses/${course.id}/modules`, {
        method: 'POST',
        body: JSON.stringify({ title: moduleTitle.trim(), status: 'published' }),
      });
      setModuleTitle('');
      await refreshCurriculum();
      setSelectedModuleId(String(result.data.id));
      setSelectedChapterId('');
      await advance(2);
    } catch (createError) {
      setError(createError instanceof Error ? createError.message : 'Le module n’a pas pu être créé.');
    } finally {
      setBusy(false);
    }
  }

  async function createChapter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedModuleId || !chapterTitle.trim()) return;
    setBusy(true);
    setError('');
    try {
      const result = await api.request<{ id: number }>(`/courses/${course.id}/modules/${selectedModuleId}/chapters`, {
        method: 'POST',
        body: JSON.stringify({
          title: chapterTitle.trim(),
          status: 'published',
          ...unlockSettingsFromForm(new FormData(event.currentTarget)),
        }),
      });
      setChapterTitle('');
      await refreshCurriculum();
      setSelectedChapterId(String(result.data.id));
      await advance(3);
    } catch (createError) {
      setError(createError instanceof Error ? createError.message : 'Le chapitre n’a pas pu être créé.');
    } finally {
      setBusy(false);
    }
  }

  async function createLesson(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedChapterId || !lessonTitle.trim()) return;
    setBusy(true);
    setError('');
    try {
      await api.request(`/courses/${course.id}/chapters/${selectedChapterId}/lessons`, {
        method: 'POST',
        body: JSON.stringify({
          title: lessonTitle.trim(),
          content: lessonContent,
          video_url: lessonVideoUrl,
          duration_minutes: lessonDuration,
          status: 'published',
          ...unlockSettingsFromForm(new FormData(event.currentTarget)),
        }),
      });
      setLessonTitle('');
      setLessonContent('');
      setLessonVideoUrl('');
      setLessonDuration(0);
      await refreshCurriculum();
      setLessonFormOpen(false);
      toast.success('Leçon ajoutée au programme.');
    } catch (createError) {
      setError(createError instanceof Error ? createError.message : 'La leçon n’a pas pu être créée.');
    } finally {
      setBusy(false);
    }
  }

  async function publishCourse() {
    if (!modules.length || !modules.some(module => module.chapters.some(chapter => chapter.lessons.length))) {
      setError('Ajoutez au moins un module, un chapitre et une leçon avant de publier.');
      return;
    }
    setBusy(true);
    setError('');
    const nextStatus = course.status === 'draft' ? 'pending' : course.status;
    try {
      if (nextStatus !== course.status) {
        await api.request(`/courses/${course.id}`, {
          method: 'PATCH',
          body: JSON.stringify({ status: nextStatus }),
        });
      }
      await cache.invalidateQueries({ queryKey: ['instructor-courses'] });
      await cache.invalidateQueries({ queryKey: ['instructor-overview'] });
      toast.success(nextStatus === 'pending'
        ? 'Formation soumise à validation avant publication.'
        : 'Les modifications de la formation ont été enregistrées.');
      navigate('/espace-formateur/formations');
    } catch (publishError) {
      setError(publishError instanceof Error ? publishError.message : 'La formation n’a pas pu être soumise.');
    } finally {
      setBusy(false);
    }
  }

  function chooseCover(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Choisissez une image JPG, PNG ou WEBP.');
      event.target.value = '';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('L’image ne peut pas dépasser 5 Mo.');
      event.target.value = '';
      return;
    }
    setError('');
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  }

  return <section className="max-w-4xl">
    <div className="grid grid-cols-2 gap-2 mb-8 sm:grid-cols-5" aria-label="Étapes de finalisation">
      {steps.map((title, index) => <button
        type="button"
        key={title}
        disabled={index > furthestStep}
        onClick={() => setStep(index)}
        aria-current={index === step ? 'step' : undefined}
        className={`border-b-2 pb-3 text-left text-xs sm:text-sm disabled:cursor-not-allowed disabled:opacity-50 ${index === step ? 'border-primary text-primary font-semibold' : 'border-border text-muted-foreground'}`}
      >
        <span className="mr-2 inline-grid h-6 w-6 place-items-center rounded-full border">{index + 1}</span>{title}
      </button>)}
    </div>

    {step === 0 && <div className="max-w-2xl space-y-5">
      <div><h2 className="text-xl font-semibold">Image mise en avant</h2><p className="mt-2 text-sm text-muted-foreground">Cette image apparaîtra sur la fiche et dans le catalogue. Formats JPG, PNG ou WEBP, 5 Mo maximum.</p></div>
      {(coverPreview || coverUrl) && <img src={coverPreview || coverUrl} alt="Aperçu de l’image mise en avant" className="aspect-video w-full rounded-lg border border-border object-cover" />}
      <label className="academy-field">Choisir une image<input className="academy-input" type="file" accept="image/jpeg,image/png,image/webp" onChange={chooseCover} /></label>
      <div className="flex flex-wrap gap-3"><Button type="button" onClick={() => void continueFromCover()} disabled={busy}>{busy ? 'Envoi…' : 'Continuer'} <ArrowRight /></Button></div>
    </div>}

    {step === 1 && <div className="space-y-6">
      <div><h2 className="text-xl font-semibold">Modules</h2><p className="mt-2 text-sm text-muted-foreground">Un module regroupe plusieurs chapitres. Choisissez un module existant ou créez-en un.</p></div>
      {curriculum.error ? <QueryError error={curriculum.error} retry={() => curriculum.refetch()} /> : curriculum.isPending ? <div className="h-20 animate-pulse rounded-lg bg-muted" /> : <>
        {modules.length > 0 && <label className="academy-field max-w-2xl">Module sélectionné<select className="academy-input" value={selectedModuleId} onChange={event => { setSelectedModuleId(event.target.value); setSelectedChapterId(''); }}>{modules.map(module => <option key={module.id} value={module.id}>{module.title}</option>)}</select></label>}
        {modules.map(module => <article key={module.id} className="border-b border-border py-3"><h3 className="font-medium">{module.title}</h3><EditableTitle courseId={course.id} itemId={module.id} title={module.title} kind="module" onChanged={refreshCurriculum} /><CurriculumConferenceForm courseId={course.id} moduleId={module.id} targetLabel={`le module « ${module.title} »`} /></article>)}
        <form className="flex flex-wrap items-end gap-3" onSubmit={createModule}>
          <label className="academy-field min-w-56 flex-1">Nouveau module<input className="academy-input" value={moduleTitle} onChange={event => setModuleTitle(event.target.value)} required maxLength={255} placeholder="Ex. Introduction" /></label>
          <Button disabled={busy || curriculum.isPending}>{busy ? 'Ajout…' : 'Ajouter le module'}</Button>
        </form>
      </>}
    </div>}

    {step === 2 && <div className="space-y-6">
      <div><h2 className="text-xl font-semibold">Chapitres</h2><p className="mt-2 text-sm text-muted-foreground">Ajoutez des chapitres au module sélectionné. Vous pourrez ensuite y ajouter plusieurs leçons.</p></div>
      {modules.length > 0 && <label className="academy-field max-w-2xl">Module<select className="academy-input" value={selectedModuleId} onChange={event => { setSelectedModuleId(event.target.value); setSelectedChapterId(''); }}>{modules.map(module => <option key={module.id} value={module.id}>{module.title}</option>)}</select></label>}
      {chapters.map(chapter => <article key={chapter.id} className="border-b border-border py-3"><h3 className="font-medium">{chapter.title}</h3><EditableTitle courseId={course.id} itemId={chapter.id} title={chapter.title} kind="chapter" onChanged={refreshCurriculum} /><CurriculumConferenceForm courseId={course.id} moduleId={Number(selectedModuleId)} chapterId={chapter.id} targetLabel={`le chapitre « ${chapter.title} »`} /></article>)}
      <form className="flex flex-wrap items-end gap-3" onSubmit={createChapter}>
        <label className="academy-field min-w-56 flex-1">Nouveau chapitre<input className="academy-input" value={chapterTitle} onChange={event => setChapterTitle(event.target.value)} required maxLength={255} placeholder="Ex. Les fondamentaux" /></label>
        <UnlockSettingsFields allowManual />
        <Button disabled={busy || !selectedModuleId}>{busy ? 'Ajout…' : 'Ajouter le chapitre'}</Button>
      </form>
    </div>}

    {step === 3 && <div className="space-y-6">
      <div><h2 className="text-xl font-semibold">Leçons</h2><p className="mt-2 text-sm text-muted-foreground">Ajoutez le contenu de cours, une vidéo et sa durée. Vous pouvez ajouter plusieurs leçons à ce chapitre.</p></div>
      {modules.length > 0 && <label className="academy-field max-w-2xl">Module<select className="academy-input" value={selectedModuleId} onChange={event => { setSelectedModuleId(event.target.value); setSelectedChapterId(''); }}>{modules.map(module => <option key={module.id} value={module.id}>{module.title}</option>)}</select></label>}
      {chapters.length > 0 && <label className="academy-field max-w-2xl">Chapitre<select className="academy-input" value={selectedChapterId} onChange={event => setSelectedChapterId(event.target.value)}>{chapters.map(chapter => <option key={chapter.id} value={chapter.id}>{chapter.title}</option>)}</select></label>}
      {lessons.map(lesson => <article key={lesson.id} className="border-b border-border py-3"><p className="font-medium">{lesson.title}</p><EditLessonForm courseId={course.id} lesson={lesson} onChanged={refreshCurriculum} /><CurriculumConferenceForm courseId={course.id} moduleId={Number(selectedModuleId)} chapterId={Number(selectedChapterId)} lessonId={lesson.id} targetLabel={`la leçon « ${lesson.title} »`} /></article>)}
      {lessonFormOpen ? <form className="grid gap-4 sm:grid-cols-2" onSubmit={createLesson}>
        <label className="academy-field sm:col-span-2">Titre de la leçon<input className="academy-input" value={lessonTitle} onChange={event => setLessonTitle(event.target.value)} required maxLength={255} /></label>
        <RichTextEditor value={lessonContent} onChange={setLessonContent} label="Contenu de la leçon" placeholder="Rédigez le cours, les consignes et les ressources…" minHeight={220} />
        <label className="academy-field sm:col-span-2">URL vidéo (facultatif)<input className="academy-input" type="url" value={lessonVideoUrl} onChange={event => setLessonVideoUrl(event.target.value)} placeholder="https://" /></label>
        <label className="academy-field">Durée (minutes)<input className="academy-input" type="number" min="0" value={lessonDuration} onChange={event => setLessonDuration(Number(event.target.value))} /></label>
        <UnlockSettingsFields />
        <div className="flex flex-wrap gap-3 sm:col-span-2"><Button disabled={busy || !selectedChapterId}>{busy ? 'Enregistrement…' : 'Ajouter la leçon'}</Button>{lessons.length > 0 && <Button type="button" variant="outline" onClick={() => setLessonFormOpen(false)}>Annuler</Button>}</div>
      </form> : <Button type="button" variant="outline" onClick={() => setLessonFormOpen(true)}>Ajouter une autre leçon <ArrowRight /></Button>}
    </div>}

    {step === 4 && <div className="max-w-2xl space-y-5">
      <div><h2 className="text-xl font-semibold">Prêt à publier ?</h2><p className="mt-2 text-sm text-muted-foreground">Vérifiez le programme avant de soumettre votre formation.</p></div>
      <div className="divide-y divide-border border-y border-border text-sm">
        <p className="py-3"><strong>Formation :</strong> {course.title}</p>
        <p className="py-3"><strong>Image mise en avant :</strong> {coverUrl ? 'Ajoutée' : 'Aucune image'}</p>
        <p className="py-3"><strong>Modules :</strong> {modules.length}</p>
        <p className="py-3"><strong>Chapitres :</strong> {modules.reduce((total, module) => total + module.chapters.length, 0)}</p>
        <p className="py-3"><strong>Leçons :</strong> {lessonCount}</p>
      </div>
      <p className="text-sm text-muted-foreground">{course.status === 'draft' ? 'La formation sera envoyée à l’équipe pédagogique pour validation avant sa mise en ligne.' : course.status === 'pending' ? 'La formation est déjà en attente de validation. Les modifications seront enregistrées dans le brouillon de validation.' : 'La formation est publiée. Vos modifications seront conservées sans changer son statut.'}</p>
      <Button onClick={() => void publishCourse()} disabled={busy || curriculum.isPending}>{busy ? 'Envoi…' : course.status === 'draft' ? 'Publier' : 'Enregistrer et terminer'} <ArrowRight /></Button>
    </div>}

    {error && <p role="alert" className="mt-6 text-sm text-destructive">{error}</p>}
    <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6">
      <Button type="button" variant="outline" onClick={onBackToDetails}>Modifier les informations</Button>
      {step > 0 && <Button type="button" variant="outline" onClick={() => setStep(current => current - 1)}>Retour</Button>}
      {step === 1 && modules.length > 0 && <Button type="button" onClick={() => void advance(2)}>Continuer vers les chapitres <ArrowRight /></Button>}
      {step === 2 && selectedModule && chapters.length > 0 && <Button type="button" onClick={() => void advance(3)}>Continuer vers les leçons <ArrowRight /></Button>}
      {step === 3 && lessonCount > 0 && <Button type="button" onClick={() => void advance(4)}>Terminer le programme <ArrowRight /></Button>}
    </div>
  </section>;
}

export function TeacherCourseEditor() {
  const { id } = useParams();
  const [savedCourse, setSavedCourse] = useState<Course>();
  const [completionStarted, setCompletionStarted] = useState(false);
  const query = useQuery({
    queryKey: ['instructor-course', id],
    queryFn: () => api.request<Course>(`/courses/${id}`),
    enabled: !!id,
    retry: false,
  });
  if (id && query.error) return <><InstructorHeading title="Formation" /><QueryError error={query.error} retry={() => query.refetch()} /></>;
  if (id && query.isPending) return <><InstructorHeading title="Chargement de la formation" /><div className="h-48 bg-muted animate-pulse rounded-lg" /></>;
  const course = savedCourse || query.data?.data;
  return <>
    <InstructorHeading
      title={completionStarted ? 'Finaliser la formation' : course ? 'Modifier la formation' : 'Créer une formation'}
      description={completionStarted && course
        ? `${course.title} · Image, programme pédagogique et publication`
        : course
          ? `${course.title} · ${courseStatus(course.status)}`
          : 'Renseignez les informations, puis construisez le programme pédagogique étape par étape.'}
    />
    {completionStarted && course
      ? <CourseCompletionWizard course={course} onBackToDetails={() => setCompletionStarted(false)} />
      : <TeacherCourseForm
        key={course?.id ?? 'new'}
        initialCourse={course}
        onSaved={saved => {
          setSavedCourse(saved);
          setCompletionStarted(true);
        }}
      />}
  </>;
}

export function TeacherStudents() {
  const courses = useInstructorCourses();
  const [selectedId, setSelectedId] = useState('');
  const courseId = selectedId || String(courses.data?.data[0]?.id || '');
  const selectedCourse = courses.data?.data.find(course => String(course.id) === courseId);
  const roster = useQuery({
    queryKey: ['instructor-students', courseId],
    queryFn: () => api.request<CourseStudent[]>(`/instructor/courses/${courseId}/students?per_page=100`),
    enabled: !!courseId,
    retry: false,
  });
  return <>
    <InstructorHeading title="Apprenants et paiements" description="Consultez les inscriptions et le statut des paiements pour chacune de vos formations." />
    {courses.error ? <QueryError error={courses.error} retry={() => courses.refetch()} /> : courses.isPending ? <div className="h-12 bg-muted animate-pulse rounded-lg" /> : !courses.data?.data.length ? <p className="text-sm text-muted-foreground border-y border-border py-6">Créez d’abord une formation pour consulter ses inscriptions.</p> : <>
      <label className="academy-field max-w-2xl">Formation<select className="academy-input" value={courseId} onChange={event => setSelectedId(event.target.value)}>{courses.data.data.map(course => <option key={course.id} value={course.id}>{course.title}</option>)}</select></label>
      {roster.error ? <div className="mt-6"><QueryError error={roster.error} retry={() => roster.refetch()} /></div> : roster.isPending ? <div className="h-32 bg-muted animate-pulse rounded-lg mt-6" /> : roster.data?.data.length ? <div className="overflow-x-auto mt-7 border-y border-border"><table className="w-full min-w-[700px] text-sm">
        <thead><tr className="text-left text-muted-foreground border-b border-border"><th className="py-3 pr-4 font-medium">Apprenant</th><th className="py-3 pr-4 font-medium">Inscription</th><th className="py-3 pr-4 font-medium">Paiement</th><th className="py-3 pr-4 font-medium">Montant</th><th className="py-3 font-medium">Date d’inscription</th></tr></thead>
        <tbody className="divide-y divide-border">{roster.data.data.map(student => <tr key={student.enrollment_id}><td className="py-4 pr-4"><p className="font-medium">{student.student_name || 'Apprenant'}</p><a className="text-xs text-muted-foreground hover:text-primary" href={`mailto:${student.student_email}`}>{student.student_email}</a></td><td className="py-4 pr-4">{enrollmentStatus(student.enrollment_status)}</td><td className="py-4 pr-4">{paymentStatus(student.payment_status, selectedCourse?.course_type)}{student.payment_updated_at && <span className="block text-xs text-muted-foreground mt-1">{new Date(`${student.payment_updated_at.replace(' ', 'T')}Z`).toLocaleDateString('fr-FR')}</span>}</td><td className="py-4 pr-4">{formatPayment(student.payment_amount, student.payment_currency)}</td><td className="py-4">{new Date(`${student.enrolled_at.replace(' ', 'T')}Z`).toLocaleDateString('fr-FR')}</td></tr>)}</tbody>
      </table></div> : <p className="text-sm text-muted-foreground border-y border-border py-6 mt-7">Aucun apprenant inscrit à cette formation.</p>}
    </>}
  </>;
}

function datetimeLocalToIso(value: string) {
  return new Date(value).toISOString();
}

function RecordingLinkEditor({ session, onSaved }: { session: InstructorSession; onSaved: () => Promise<unknown> }) {
  const [recordingUrl, setRecordingUrl] = useState(session.recording_url || '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await api.request(`/live-sessions/${session.id}/recording`, {
        method: 'POST',
        body: JSON.stringify({ recording_url: recordingUrl.trim() }),
      });
      await onSaved();
      toast.success('Lien d’enregistrement mis à jour.');
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Le lien n’a pas pu être enregistré.');
    } finally {
      setBusy(false);
    }
  }

  return <form onSubmit={save} className="flex flex-wrap items-end gap-2 w-full sm:max-w-xl">
    <label className="academy-field flex-1 min-w-56">Lien de l’enregistrement
      <input className="academy-input" type="url" value={recordingUrl} onChange={event => setRecordingUrl(event.target.value)} placeholder="https://" />
    </label>
    <Button variant="outline" size="sm" disabled={busy}>{busy ? 'Enregistrement…' : 'Enregistrer le lien'}</Button>
    {error && <p role="alert" className="w-full text-sm text-destructive">{error}</p>}
  </form>;
}

export function TeacherConferences() {
  const cache = useQueryClient();
  const courses = useInstructorCourses();
  const sessions = useQuery({
    queryKey: ['instructor-sessions'],
    queryFn: () => api.request<InstructorSession[]>('/live-sessions?per_page=100'),
    retry: false,
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function createSession(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const startsAt = String(form.get('starts_at') || '');
    const endsAt = String(form.get('ends_at') || '');
    if (new Date(endsAt).getTime() <= new Date(startsAt).getTime()) {
      setError('La fin doit être postérieure au début de la conférence.');
      return;
    }
    setBusy(true);
    try {
      await api.request('/live-sessions', {
        method: 'POST',
        body: JSON.stringify({
          course_id: Number(form.get('course_id')),
          title: form.get('title'),
          description: form.get('description'),
          starts_at: datetimeLocalToIso(startsAt),
          ends_at: datetimeLocalToIso(endsAt),
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
          provider: form.get('provider'),
          join_url: form.get('join_url'),
          recording_url: form.get('recording_url'),
          status: 'scheduled',
        }),
      });
      formElement.reset();
      await cache.invalidateQueries({ queryKey: ['instructor-sessions'] });
      await cache.invalidateQueries({ queryKey: ['instructor-overview'] });
      toast.success('Conférence programmée.');
    } catch (createError) {
      setError(createError instanceof Error ? createError.message : 'La conférence n’a pas pu être programmée.');
    } finally {
      setBusy(false);
    }
  }

  return <>
    <InstructorHeading title="Conférences" description="Planifiez vos visioconférences et partagez les liens de participation ou d’enregistrement." />
    {courses.error ? <QueryError error={courses.error} retry={() => courses.refetch()} /> : courses.isPending ? <div className="h-40 bg-muted animate-pulse rounded-lg" /> : !courses.data?.data.length ? <p className="text-sm text-muted-foreground border-y border-border py-6">Créez d’abord une formation pour programmer une conférence.</p> : <form onSubmit={createSession} className="grid sm:grid-cols-2 gap-5 max-w-3xl border-b border-border pb-8">
      <label className="academy-field sm:col-span-2">Formation<select className="academy-input" name="course_id" required>{courses.data.data.map(course => <option key={course.id} value={course.id}>{course.title}</option>)}</select></label>
      <label className="academy-field sm:col-span-2">Titre de la conférence<input className="academy-input" name="title" required maxLength={255} /></label>
      <label className="academy-field sm:col-span-2">Description<textarea className="academy-input min-h-20" name="description" /></label>
      <label className="academy-field">Début<input className="academy-input" name="starts_at" type="datetime-local" required /></label>
      <label className="academy-field">Fin<input className="academy-input" name="ends_at" type="datetime-local" required /></label>
      <label className="academy-field">Plateforme<select className="academy-input" name="provider"><option value="google_meet">Google Meet</option><option value="zoom">Zoom</option><option value="teams">Microsoft Teams</option><option value="jitsi">Jitsi</option><option value="other">Autre</option></select></label>
      <label className="academy-field">Lien de participation<input className="academy-input" name="join_url" type="url" placeholder="https://" /></label>
      <label className="academy-field sm:col-span-2">Lien de l’enregistrement (facultatif)<input className="academy-input" name="recording_url" type="url" placeholder="https://" /></label>
      {error && <p role="alert" className="text-sm text-destructive sm:col-span-2">{error}</p>}
      <div className="sm:col-span-2"><Button disabled={busy}>{busy ? 'Programmation…' : 'Programmer la conférence'} <CalendarDays /></Button></div>
    </form>}
    {sessions.error ? <div className="mt-8"><QueryError error={sessions.error} retry={() => sessions.refetch()} /></div> : sessions.isPending ? <div className="h-24 bg-muted animate-pulse rounded-lg mt-8" /> : <section className="mt-8">
      <h2 className="text-xl mb-4">Mes conférences</h2>
      {sessions.data?.data.length ? <div className="divide-y divide-border border-y border-border">{sessions.data.data.map(session => {
        const joinUrl = safeUrl(session.join_url);
        const recordingUrl = safeUrl(session.recording_url);
        const curriculumContext = session.lesson_title
          ? `Leçon : ${session.lesson_title}`
          : session.chapter_title
            ? `Chapitre : ${session.chapter_title}`
            : session.module_title
              ? `Module : ${session.module_title}`
              : '';
        return <article key={session.id} className="py-5 flex flex-wrap items-start justify-between gap-4">
          <div><h3 className="font-semibold">{session.title}</h3><p className="text-sm text-muted-foreground mt-1">{session.course_title} · {session.provider}{curriculumContext ? ` · ${curriculumContext}` : ''}</p><p className="text-xs text-muted-foreground mt-2">{new Date(`${session.starts_at.replace(' ', 'T')}Z`).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })} · {session.timezone}</p><p className="text-xs text-muted-foreground mt-1">Statut : {session.status === 'scheduled' ? 'Programmée' : session.status === 'live' ? 'En cours' : session.status === 'cancelled' ? 'Annulée' : 'Terminée'}</p></div>
          <div className="flex flex-wrap gap-2">{joinUrl && <Button asChild variant="outline" size="sm"><a href={joinUrl} target="_blank" rel="noreferrer">Ouvrir la visioconférence <ExternalLink /></a></Button>}{recordingUrl && <Button asChild variant="ghost" size="sm"><a href={recordingUrl} target="_blank" rel="noreferrer">Voir l’enregistrement <ExternalLink /></a></Button>}</div>
          <RecordingLinkEditor session={session} onSaved={() => cache.invalidateQueries({ queryKey: ['instructor-sessions'] })} />
        </article>;
      })}</div> : <p className="text-sm text-muted-foreground border-y border-border py-6">Aucune conférence programmée.</p>}
    </section>}
  </>;
}
