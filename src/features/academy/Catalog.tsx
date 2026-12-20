import { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Clock3, Search, BookOpen, GraduationCap, CreditCard } from './GoogleIcons';
import { Button } from '@/components/ui/button';
import { api, safeUrl } from '@/lib/wordpress/client';
import type { Course, Curriculum } from '@/lib/wordpress/types';
import { AcademyLayout, PageHeading, DataState, usePageTitle } from './Shared';
import { useAcademyAuth } from './AuthContext';
interface CheckoutResult {
  status: 'enrolled' | 'payment_required';
  enrollment_id?: number;
  payment?: { id: number; status: string; checkout_url: string; amount: number; currency: string };
  payment_methods?: Array<'mobile_money'>;
}
interface PaymentStatus { id: number; status: 'pending' | 'paid' | 'failed' | 'canceled'; checkout_url: string | null }

function CourseEnrollmentAction({ course }: { course: Course }) {
  const { student } = useAcademyAuth();
  const cache = useQueryClient();
  const navigate = useNavigate();
  const location = useLocation();
  const [busy, setBusy] = useState(false);
  const [paymentId, setPaymentId] = useState<number | null>(null);
  const [paymentMethods, setPaymentMethods] = useState<Array<'mobile_money'>>([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const payment = useQuery({
    queryKey: ['payment-status', paymentId],
    queryFn: () => api.request<PaymentStatus>(`/payments/${paymentId}`),
    enabled: paymentId !== null,
    retry: false,
    refetchInterval: query => !query.state.data || query.state.data.data.status === 'pending' ? 4000 : false,
  });
  const paymentState = payment.data?.data.status;

  useEffect(() => {
    if (paymentState === 'paid') {
      setMessage('Paiement confirmé. Votre formation est maintenant accessible.');
      void cache.invalidateQueries({ queryKey: ['enrollments', student?.id] });
    } else if (paymentState === 'failed' || paymentState === 'canceled') {
      setMessage('Le paiement n’a pas été confirmé. Vous pouvez réessayer.');
    }
  }, [cache, paymentState, student?.id]);

  async function enroll() {
    if (!student) {
      navigate('/espace-etudiant/connexion', { state: { from: location.pathname } });
      return;
    }

    const checkoutWindow = course.course_type === 'paid' ? window.open('about:blank', '_blank') : null;
    if (course.course_type === 'paid' && !checkoutWindow) {
      setError('Autorisez les fenêtres pop-up pour ouvrir le paiement, puis réessayez.');
      return;
    }

    setBusy(true);
    setError('');
    setMessage('');
    try {
      const result = await api.request<CheckoutResult>('/payments/checkout', {
        method: 'POST',
        body: JSON.stringify({ course_id: course.id }),
        signal: AbortSignal.timeout(30000),
      });
      if (result.data.status === 'enrolled') {
        checkoutWindow?.close();
        await cache.invalidateQueries({ queryKey: ['enrollments', student.id] });
        navigate(`/espace-etudiant/formations/${course.id}`);
        return;
      }

      setPaymentMethods(result.data.payment_methods ?? []);
      const checkoutUrl = result.data.payment?.checkout_url;
      if (!result.data.payment?.id || !checkoutUrl) {
        checkoutWindow?.close();
        throw new Error('La session de paiement reçue est incomplète.');
      }
      if (checkoutWindow) {
        checkoutWindow.opener = null;
        checkoutWindow.location.href = checkoutUrl;
      } else {
        window.open(checkoutUrl, '_blank', 'noopener,noreferrer');
      }
      setPaymentId(result.data.payment.id);
      setMessage('Terminez le paiement dans le nouvel onglet. Votre accès sera activé après confirmation.');
    } catch (err) {
      checkoutWindow?.close();
      setError(err instanceof Error ? err.message : 'L’inscription est momentanément indisponible.');
    } finally {
      setBusy(false);
    }
  }

  return <div className="mt-4">
    {course.course_type === 'paid' && (
      <p className="mb-3 text-xs text-muted-foreground">
        {paymentMethods.length ? 'Moyen de paiement : Mobile Money' : 'Paiement sécurisé via Nyole'}
      </p>
    )}
    <Button className="w-full" disabled={busy} onClick={enroll}>
      {busy ? 'Préparation…' : course.course_type === 'paid' ? 'S’inscrire et payer' : 'S’inscrire au cours'}
      {course.course_type === 'paid' ? <CreditCard /> : <ArrowRight />}
    </Button>
    {message && <p role="status" className="text-xs text-muted-foreground mt-3">{message}</p>}
    {paymentId !== null && payment.isError && paymentState !== 'paid' && <p role="status" className="text-xs text-muted-foreground mt-3">La vérification du paiement est temporairement indisponible. Gardez cette page ouverte, l’accès sera actualisé après confirmation.</p>}
    {paymentState === 'paid' && <Button asChild variant="link" className="px-0 mt-1"><Link to={`/espace-etudiant/formations/${course.id}`}>Ouvrir la formation <ArrowRight /></Link></Button>}
    {error && <p role="alert" className="text-xs text-destructive mt-3">{error}</p>}
  </div>;
}

export function CourseCard({ course }: { course: Course }) {
  const cover = safeUrl(course.cover_url);
  return <article className="academy-course">
    <div className="academy-course-image">{cover ? <img src={cover} alt={course.title} loading="lazy" width={640} height={400}/> : <BookOpen size={46}/>}<span>{course.level || 'Formation'}</span></div>
    <div className="p-6">
      <p className="text-xs text-muted-foreground flex gap-2 items-center"><Clock3 size={14}/>{course.duration_minutes ? `${Math.round(course.duration_minutes / 60)} h` : 'À votre rythme'}<span>·</span>{course.language || 'Français'}</p>
      <h3 className="mt-4 text-xl leading-7">{course.title}</h3>
      <p className="mt-3 text-sm text-muted-foreground line-clamp-2">{course.short_description}</p>
      <div className="mt-6 pt-4 border-t border-border flex items-center justify-between gap-2">
        <span className="text-sm">{course.course_type === 'free' ? 'Gratuit' : `${course.sale_price || course.regular_price || ''} ${course.currency_code}`}</span>
        <Button asChild variant="ghost" size="icon" aria-label={`Découvrir ${course.title}`}><Link to={`/formations/${course.id}`}><ArrowUpRight/></Link></Button>
      </div>
      <CourseEnrollmentAction course={course}/>
    </div>
  </article>;
}
export function FeaturedCourses() { const query = useQuery({ queryKey: ['courses','featured'], queryFn: () => api.request<Course[]>('/courses?per_page=3', {}, false), retry: false }); return query.data?.data.length ? <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{query.data.data.map(c => <CourseCard key={c.id} course={c}/>)}</div> : <DataState loading={query.isPending} error={query.error} empty="Les formations seront bientôt disponibles." retry={() => query.refetch()}/>; }
export function CatalogPage() {
  usePageTitle('Nos formations'); const [search,setSearch] = useState(''); const [level,setLevel] = useState(''); const [page,setPage] = useState(1);
  const query = useQuery({ queryKey: ['courses',search,level,page], queryFn: () => api.request<Course[]>(`/courses?${new URLSearchParams({ search, level, page: String(page), per_page: '9' })}`, {}, false), retry: false });
  return <AcademyLayout><PageHeading eyebrow="LE SAVOIR À VOTRE PORTÉE" title="Trouvez votre prochaine formation." description="Explorez de nouvelles compétences et donnez une nouvelle direction à votre parcours."/><section className="academy-container py-12"><div className="flex flex-col md:flex-row gap-4 justify-between mb-10"><label className="academy-search"><Search size={18}/><input aria-label="Rechercher une formation" placeholder="Quelle compétence souhaitez-vous développer ?" value={search} onChange={e => {setSearch(e.target.value);setPage(1);}}/></label><select className="academy-input md:max-w-52" aria-label="Niveau de formation" value={level} onChange={e => {setLevel(e.target.value);setPage(1);}}><option value="">Tous les niveaux</option><option value="beginner">Débutant</option><option value="intermediate">Intermédiaire</option><option value="advanced">Avancé</option><option value="expert">Expert</option></select></div>{query.data?.data.length ? <><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{query.data.data.map(c => <CourseCard key={c.id} course={c}/>)}</div><div className="flex items-center justify-center gap-5 mt-10"><Button variant="outline" disabled={page === 1} onClick={() => setPage(page-1)}>Précédent</Button><span className="text-sm">Page {page} / {query.data.meta?.total_pages || 1}</span><Button variant="outline" disabled={page >= (query.data.meta?.total_pages || 1)} onClick={() => setPage(page+1)}>Suivant</Button></div></> : <DataState loading={query.isPending} error={query.error} empty="Aucune formation ne correspond à votre recherche." retry={() => query.refetch()}/>}</section></AcademyLayout>;
}
export function CourseDetailPage() {
  const {id} = useParams(); const course = useQuery({queryKey:['course',id],queryFn:() => api.request<Course>(`/courses/${id}`,{},false),retry:false}); const curriculum = useQuery({queryKey:['curriculum',id],queryFn:() => api.request<Curriculum>(`/courses/${id}/curriculum`),enabled:!!course.data?.data.public_course,retry:false}); usePageTitle(course.data?.data.title || 'Formation');
  const c=course.data?.data;
  return <AcademyLayout>{!c ? <div className="academy-container py-20"><DataState loading={course.isPending} error={course.error} retry={() => course.refetch()}/></div> : <><PageHeading eyebrow={`FORMATION · ${c.level || 'TOUS NIVEAUX'}`} title={c.title} description={c.short_description}/><section className="academy-container py-12 grid lg:grid-cols-[1fr_340px] gap-12"><div>{safeUrl(c.cover_url) && <img src={safeUrl(c.cover_url)} alt={c.title} className="w-full aspect-video object-cover rounded-lg mb-10" width={900} height={506}/>}<h2 className="text-2xl mb-5">À propos de cette formation</h2><p className="whitespace-pre-line text-muted-foreground leading-8">{c.description.replace(/<[^>]*>/g,'')}</p>{[['Objectifs pédagogiques',c.objectives],['Prérequis',c.prerequisites],['À qui s’adresse cette formation ?',c.target_audience]].map(([title,text]) => text && <div key={title} className="mt-8"><h2 className="text-xl mb-3">{title}</h2><p className="whitespace-pre-line text-muted-foreground leading-7">{text.replace(/<[^>]*>/g,'')}</p></div>)}<h2 className="text-2xl mt-10 mb-5">Programme de formation</h2>{curriculum.data?.data.modules.map(m => <details key={m.id} className="border-b border-border py-5"><summary className="font-semibold cursor-pointer">{m.title}</summary>{m.chapters.map(ch => <div key={ch.id} className="pl-5 mt-4"><h3 className="text-base">{ch.title}</h3>{ch.lessons.map(l => <p key={l.id} className="text-muted-foreground text-sm py-2 flex gap-2"><BookOpen size={15}/>{l.title}</p>)}</div>)}</details>)}{!c.public_course && <p className="text-muted-foreground">Le programme détaillé est réservé aux étudiants inscrits.</p>}{c.public_course && <DataState loading={curriculum.isPending} error={curriculum.error} empty={curriculum.data?.data.modules.length ? undefined : 'Le programme n’est pas encore disponible.'} retry={() => curriculum.refetch()}/>}</div><aside className="border border-border rounded-lg p-7 h-fit"><GraduationCap className="text-primary mb-5" size={32}/><h2 className="text-xl">Votre prochain chapitre</h2><div className="space-y-4 py-7 text-sm"><p className="flex justify-between">Niveau <span>{c.level}</span></p><p className="flex justify-between">Langue <span>{c.language || 'Français'}</span></p><p className="flex justify-between">Durée <span>{c.duration_minutes ? `${c.duration_minutes} minutes` : 'À votre rythme'}</span></p></div><CourseEnrollmentAction course={c}/><p className="text-xs text-muted-foreground mt-4 leading-5">{c.course_type === 'free' ? 'Votre accès est activé immédiatement après votre inscription.' : 'Votre accès sera activé après confirmation de votre paiement.'}</p></aside></section></>}</AcademyLayout>;
}

export function PaymentReturnPage() {
  const { search } = useLocation();
  const canceled = new URLSearchParams(search).get('annule') === '1';
  usePageTitle('Retour de paiement');
  return <AcademyLayout>
    <PageHeading eyebrow="PAIEMENT" title={canceled ? 'Paiement interrompu' : 'Vérification du paiement'} description={canceled ? 'Vous avez quitté le parcours de paiement.' : 'La confirmation de votre paiement est vérifiée par l’académie.'}/>
    <section className="academy-container py-12 max-w-2xl">
      <p className="text-muted-foreground leading-7">{canceled ? 'Si vous avez déjà payé, revenez à l’onglet de l’académie et patientez pendant la vérification. Sinon, vous pourrez relancer votre inscription depuis la formation.' : 'Ne considérez pas cette page comme une confirmation de paiement. Revenez à l’onglet de l’académie : votre accès sera ouvert uniquement après confirmation par Nyole.'}</p>
      <Button asChild className="mt-7"><Link to="/formations">Retour aux formations <ArrowRight/></Link></Button>
    </section>
  </AcademyLayout>;
}
