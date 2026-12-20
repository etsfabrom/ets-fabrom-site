import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, Clock3, GraduationCap, ShieldCheck } from './GoogleIcons';
import { Button } from '@/components/ui/button';
import { api, WordPressError } from '@/lib/wordpress/client';
import { AcademyLayout, PageHeading, usePageTitle } from './Shared';

export function InstructorApplicationPage() {
  usePageTitle('Devenir formateur');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [emailFailed, setEmailFailed] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    const formElement = event.currentTarget;
    const values = new FormData(formElement);
    const password = String(values.get('password') || '');
    if (password !== values.get('confirmation')) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    setBusy(true);
    try {
      await api.request('/instructor/apply', {
        method: 'POST',
        body: JSON.stringify({
          first_name: values.get('first_name'),
          last_name: values.get('last_name'),
          email: values.get('email'),
          phone: values.get('phone'),
          specialty: values.get('specialty'),
          experience: values.get('experience'),
          motivation: values.get('motivation'),
          password,
          consent: values.get('consent') === 'on',
        }),
      }, false);
      setSubmitted(true);
    } catch (submitError) {
      if (submitError instanceof WordPressError && submitError.code === 'rest_oredy_instructor_confirmation_email_failed') {
        setSubmitted(true);
        setEmailFailed(true);
      }
      setError(submitError instanceof Error ? submitError.message : 'La candidature n’a pas pu être envoyée.');
    } finally {
      setBusy(false);
    }
  }

  return <AcademyLayout>
    <PageHeading
      eyebrow="REJOINDRE L’ÉQUIPE PÉDAGOGIQUE"
      title="Devenez formateur à FABROM ACADÉMIE."
      description="Présentez votre expérience et votre domaine d’expertise. L’administration examinera votre candidature avant d’activer votre espace formateur."
    />
    <div className="academy-container py-12 grid lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)] gap-12">
      <section>
        {submitted ? <div className="max-w-2xl border border-primary/30 bg-primary/5 rounded-xl p-7" role={emailFailed ? 'alert' : 'status'}>
          <Check className="text-primary mb-4" size={28} />
          <h2 className="text-2xl font-semibold">{emailFailed ? 'Votre candidature a été enregistrée.' : 'Votre candidature a été envoyée.'}</h2>
          <p className="text-muted-foreground leading-7 mt-4">{emailFailed ? `${error} Votre dossier est bien enregistré; ne renvoyez pas le formulaire.` : 'Un courriel de confirmation vient de vous être envoyé. Votre compte restera en attente pendant l’examen. L’administration vous écrira dès que sa décision sera prise.'}</p>
          <Button asChild className="mt-6"><Link to="/guide-formateur">Lire le guide formateur <ArrowRight /></Link></Button>
        </div> : <form onSubmit={submit} className="grid sm:grid-cols-2 gap-5 max-w-3xl">
          <label className="academy-field">Prénom<input className="academy-input" name="first_name" autoComplete="given-name" maxLength={100} required /></label>
          <label className="academy-field">Nom<input className="academy-input" name="last_name" autoComplete="family-name" maxLength={100} required /></label>
          <label className="academy-field sm:col-span-2">Adresse e-mail<input className="academy-input" name="email" type="email" autoComplete="email" maxLength={100} placeholder="vous@exemple.com" required /></label>
          <label className="academy-field sm:col-span-2">Téléphone (facultatif)<input className="academy-input" name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
          <label className="academy-field sm:col-span-2">Votre spécialité<input className="academy-input" name="specialty" maxLength={120} placeholder="Ex. Gestion, informatique, langues…" required /></label>
          <label className="academy-field sm:col-span-2">Votre expérience<textarea className="academy-input min-h-28" name="experience" maxLength={2000} required placeholder="Présentez votre expérience professionnelle ou pédagogique." /></label>
          <label className="academy-field sm:col-span-2">Pourquoi souhaitez-vous enseigner à FABROM ACADÉMIE ?<textarea className="academy-input min-h-28" name="motivation" maxLength={2000} required /></label>
          <label className="academy-field">Mot de passe<input className="academy-input" name="password" type="password" autoComplete="new-password" minLength={10} required /><span className="text-xs text-muted-foreground font-normal">10 caractères minimum.</span></label>
          <label className="academy-field">Confirmer le mot de passe<input className="academy-input" name="confirmation" type="password" autoComplete="new-password" minLength={10} required /></label>
          <label className="sm:col-span-2 flex items-start gap-3 text-sm text-muted-foreground">
            <input className="mt-1 accent-primary" type="checkbox" name="consent" required />
            <span>J’accepte que les informations fournies soient utilisées par FABROM ACADÉMIE pour examiner ma candidature et me contacter au sujet de son résultat. Consultez la <Link className="text-primary underline" to="/confidentialite">politique de confidentialité</Link>.</span>
          </label>
          {error && <p role="alert" className="text-sm text-destructive sm:col-span-2">{error}</p>}
          <div className="sm:col-span-2">
            <Button disabled={busy}>{busy ? 'Envoi en cours…' : 'Envoyer ma candidature'} <ArrowRight /></Button>
            <p className="text-xs text-muted-foreground mt-3">Votre compte n’aura aucun accès formateur avant la validation de l’administration.</p>
          </div>
        </form>}
      </section>
      <aside className="space-y-7 lg:border-l lg:border-border lg:pl-10">
        <div><Clock3 className="text-primary mb-3" /><h2 className="text-lg font-semibold">Examen de la candidature</h2><p className="text-sm leading-7 text-muted-foreground mt-2">L’équipe pédagogique examine votre profil. Vous recevrez un e-mail dès qu’une décision sera prise, généralement dans les heures qui suivent.</p></div>
        <div><ShieldCheck className="text-primary mb-3" /><h2 className="text-lg font-semibold">Activation après validation</h2><p className="text-sm leading-7 text-muted-foreground mt-2">Seuls les candidats approuvés peuvent se connecter à l’espace formateur et publier des formations.</p></div>
        <div className="border-t border-border pt-6"><BookOpen className="text-primary mb-3" /><h2 className="text-lg font-semibold">En attendant, préparez-vous</h2><p className="text-sm leading-7 text-muted-foreground mt-2">Découvrez comment structurer une formation et préparer vos leçons.</p><Button asChild variant="link" className="px-0 mt-2"><Link to="/guide-formateur">Consulter le guide de publication <ArrowRight /></Link></Button></div>
        <div className="border-t border-border pt-6"><GraduationCap className="text-primary mb-3" /><p className="text-sm text-muted-foreground">Vous avez déjà un accès formateur ? <Link className="text-primary underline" to="/espace-formateur/connexion">Connectez-vous ici.</Link></p></div>
      </aside>
    </div>
  </AcademyLayout>;
}

export function InstructorGuidePage() {
  usePageTitle('Guide de publication des cours');
  const steps = [
    ['Créer une formation', 'Après validation de votre candidature, connectez-vous à votre espace formateur. Ouvrez « Mes formations », puis « Créer une formation ». Renseignez le titre, le résumé, la description, le public cible, les objectifs, la langue, le niveau et la durée.'],
    ['Choisir le tarif et préparer le contenu', 'Indiquez si la formation est gratuite ou payante. Pour une formation payante, renseignez le prix et la devise. Les nouvelles formations sont enregistrées en brouillon et soumises à l’examen de l’académie avant publication.'],
    ['Organiser le programme', 'Dans le programme pédagogique, créez des modules, puis les chapitres correspondants. Ajoutez une leçon à chaque chapitre, avec un titre, du contenu et, si nécessaire, un lien vidéo HTTPS provenant d’un service externe.'],
    ['Programmer des conférences', 'Dans votre espace, ouvrez « Conférences » pour planifier une visioconférence liée à l’une de vos formations. Ajoutez le lien de participation et, après la séance, le lien de l’enregistrement si vous en disposez.'],
    ['Suivre les apprenants', 'La rubrique « Apprenants et paiements » affiche les inscriptions à vos formations, leur statut et les informations de paiement disponibles. Les données restent gérées par le plugin Oredy Class sur WordPress.'],
  ];

  return <AcademyLayout>
    <PageHeading
      eyebrow="RESSOURCES FORMATEUR"
      title="Guide de publication d’un cours."
      description="Les étapes pour préparer une formation claire, organiser ses leçons et suivre les apprenants sur FABROM ACADÉMIE."
    />
    <div className="academy-container py-12 max-w-4xl">
      <div className="border border-border rounded-xl p-6 sm:p-8 mb-10 bg-card">
        <p className="font-semibold">Accès réservé après validation</p>
        <p className="text-sm text-muted-foreground leading-7 mt-2">Vous pouvez lire ce guide pendant l’examen de votre candidature. La connexion et la création de cours seront activées après approbation par l’administration.</p>
        <Button asChild variant="outline" className="mt-5"><Link to="/devenir-formateur">Postuler comme formateur <ArrowRight /></Link></Button>
      </div>
      <ol className="space-y-8">
        {steps.map(([title, description], index) => <li key={title} className="grid sm:grid-cols-[3rem_1fr] gap-4 border-b border-border pb-8">
          <span className="text-primary font-semibold text-lg">0{index + 1}</span>
          <div><h2 className="text-xl font-semibold">{title}</h2><p className="text-muted-foreground leading-7 mt-3">{description}</p></div>
        </li>)}
      </ol>
      <div className="mt-10"><Button asChild><Link to="/espace-formateur/connexion">Accéder à mon espace formateur <ArrowRight /></Link></Button></div>
    </div>
  </AcademyLayout>;
}
