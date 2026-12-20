import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mail, MapPin, ShieldCheck, Eye, EyeOff } from './GoogleIcons';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/wordpress/client';
import { AcademyLayout, PageHeading, usePageTitle } from './Shared';
import { hasInstructorAccess, useAcademyAuth } from './AuthContext';
export function AccountPage({ mode }: { mode?: 'instructor' }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { login, logout } = useAcademyAuth();
  const routeState = location.state as { from?: unknown } | null;
  const instructorMode = mode === 'instructor' || location.pathname.startsWith('/espace-formateur/');
  const candidate = routeState?.from;
  const safeCandidate = typeof candidate === 'string'
    && candidate.startsWith('/')
    && !candidate.startsWith('//')
    && (instructorMode ? candidate.startsWith('/espace-formateur') : !candidate.startsWith('/espace-formateur'));
  const returnTo = safeCandidate
    ? candidate as string
    : instructorMode ? '/espace-formateur/tableau-de-bord' : '/espace-etudiant/tableau-de-bord';
  const register = location.pathname.includes('inscription');
  const forgot = location.pathname.includes('mot-de-passe-oublie');
  const reset = location.pathname.includes('reinitialiser');
  const title = instructorMode
    ? forgot ? 'Retrouvez votre accès formateur.' : reset ? 'Un nouveau départ.' : 'Votre espace pédagogique.'
    : register ? 'Votre avenir commence ici.' : forgot ? 'Retrouvez votre accès.' : reset ? 'Un nouveau départ.' : 'Heureux de vous retrouver.';
  usePageTitle(instructorMode ? 'Connexion formateur' : register ? 'Inscription' : forgot ? 'Mot de passe oublié' : reset ? 'Réinitialiser le mot de passe' : 'Connexion');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [show, setShow] = useState(false);
  const loginUrl = instructorMode ? '/espace-formateur/connexion' : '/espace-etudiant/connexion';
  const forgotUrl = instructorMode ? '/espace-formateur/mot-de-passe-oublie' : '/espace-etudiant/mot-de-passe-oublie';

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setSuccess('');
    const values = new FormData(e.currentTarget);
    const email = String(values.get('email') || '');
    const password = String(values.get('password') || '');
    if ((register || reset) && password !== values.get('confirmation')) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    setBusy(true);
    try {
      if (register) {
        const result = await api.request<{ email_verification_required: boolean }>('/auth/register', {
          method: 'POST',
          body: JSON.stringify({ email, password, first_name: values.get('first_name'), last_name: values.get('last_name') }),
        }, false);
        setSuccess(result.data.email_verification_required
          ? 'Votre compte a été créé. La validation de votre adresse e-mail est requise par l’académie.'
          : 'Votre compte a été créé. Vous pouvez maintenant vous connecter.');
      } else if (forgot) {
        const result = await api.request<{ message: string }>('/auth/forgot-password', {
          method: 'POST', body: JSON.stringify({ email }),
        }, false);
        setSuccess(result.data.message);
      } else if (reset) {
        const params = new URLSearchParams(location.search);
        await api.request('/auth/reset-password', {
          method: 'POST', body: JSON.stringify({ password, key: params.get('key'), login: params.get('login') }),
        }, false);
        setSuccess('Votre mot de passe a été modifié. Vous pouvez vous connecter.');
      } else {
        const profile = await login(email, password);
        if (instructorMode && !hasInstructorAccess(profile)) {
          try {
            await logout();
          } catch (logoutError) {
            const detail = logoutError instanceof Error ? ` Détail : ${logoutError.message}` : '';
            setError(`Ce compte ne possède pas le rôle Formateur. La session locale a été fermée, mais la déconnexion du serveur a échoué.${detail}`);
            return;
          }
          setError('Ce compte ne possède pas le rôle Formateur. Demandez à l’administration de l’académie de vous attribuer cet accès.');
          return;
        }
        navigate(hasInstructorAccess(profile) && !instructorMode ? '/espace-formateur/tableau-de-bord' : returnTo);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue.');
    } finally {
      setBusy(false);
    }
  }

  return <AcademyLayout><div className="academy-container academy-account grid lg:grid-cols-2 gap-12 lg:gap-24"><div className="academy-account-intro"><p className="academy-eyebrow">{instructorMode ? 'ESPACE FORMATEUR' : 'VOTRE ESPACE, VOTRE PARCOURS'}</p><h1>{title}</h1><p className="text-muted-foreground leading-8 mt-6 max-w-md">{instructorMode ? 'Retrouvez vos formations, vos apprenants et vos conférences dans votre espace pédagogique.' : 'Chaque nouvelle compétence ouvre une porte. Retrouvez vos formations et poursuivez votre parcours avec FABROM ACADÉMIE.'}</p><div className="flex gap-3 mt-10 items-center text-sm"><ShieldCheck className="text-primary"/> Un espace personnel et sécurisé.</div></div><div className="max-w-md w-full"><h2 className="text-2xl mb-7">{register ? 'Créer un compte' : forgot ? 'Mot de passe oublié' : reset ? 'Nouveau mot de passe' : instructorMode ? 'Connexion formateur' : 'Se connecter'}</h2><form key={location.pathname} onSubmit={submit} className="space-y-5">{register && <div className="grid sm:grid-cols-2 gap-4"><label className="academy-field">Prénom<input className="academy-input" name="first_name" autoComplete="given-name" required/></label><label className="academy-field">Nom<input className="academy-input" name="last_name" autoComplete="family-name" required/></label></div>}{!reset && <label className="academy-field">Adresse e-mail<input className="academy-input" name="email" type="email" autoComplete="email" placeholder="vous@exemple.com" required/></label>}{!forgot && <><label className="academy-field">Mot de passe<div className="relative"><input className="academy-input pr-12" name="password" type={show ? 'text' : 'password'} minLength={register || reset ? 10 : undefined} autoComplete={register || reset ? 'new-password' : 'current-password'} required/><Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1" aria-label={show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'} onClick={() => setShow(!show)}>{show ? <EyeOff/> : <Eye/>}</Button></div>{(register || reset) && <span className="text-xs text-muted-foreground font-normal">Au moins 10 caractères.</span>}</label>{(register || reset) && <label className="academy-field">Confirmer le mot de passe<input className="academy-input" name="confirmation" type="password" autoComplete="new-password" required/></label>}</>}{register && <label className="flex items-start gap-3 text-sm text-muted-foreground"><input type="checkbox" required className="mt-1 accent-primary"/><span>J’accepte les <Link className="text-primary underline" to="/conditions">conditions d’utilisation</Link> et la <Link className="text-primary underline" to="/confidentialite">politique de confidentialité</Link>.</span></label>}{!register && !forgot && !reset && <Link className="block text-sm text-primary text-right" to={forgotUrl} state={location.state}>Mot de passe oublié ?</Link>}{error && <p role="alert" className="text-sm text-destructive">{error}</p>}{success && <p role="status" className="p-4 border border-border bg-muted text-sm leading-6">{success}</p>}<Button type="submit" className="w-full h-12" disabled={busy || !!success && register}>{busy ? 'Veuillez patienter…' : register ? 'Créer mon compte' : forgot ? 'Envoyer le lien' : reset ? 'Enregistrer le mot de passe' : 'Se connecter'}<ArrowRight/></Button></form><p className="text-center text-sm text-muted-foreground mt-6">{register || forgot || reset ? 'Déjà un compte ?' : instructorMode ? 'Pas encore de compte formateur ?' : 'Votre première visite ?'} <Link to={register || forgot || reset ? loginUrl : instructorMode ? '/devenir-formateur' : '/espace-etudiant/inscription'} state={location.state} className="text-primary font-semibold">{register || forgot || reset ? 'Se connecter' : instructorMode ? 'Postuler comme formateur' : 'Créer un compte'}</Link></p></div></div></AcademyLayout>;
}
const faq=[['Comment créer un compte ?','Le formulaire d’inscription permet de créer votre compte personnel. L’académie confirme ensuite votre accès aux formations.'],['Où retrouver mes cours ?','Après connexion, vos formations sont disponibles dans votre espace étudiant, à la rubrique Mes formations.'],['Puis-je apprendre depuis mon téléphone ?','Oui. Vous pouvez consulter vos contenus et votre calendrier sur téléphone, tablette ou ordinateur.'],['Comment obtenir mon certificat ?','Les conditions dépendent de la formation. L’académie valide les exigences et délivre votre certificat lorsque celles-ci sont satisfaites.']];
export function InstitutionalPage() {
  const {pathname}=useLocation(); usePageTitle(pathname === '/a-propos' ? 'L’académie' : pathname === '/contact' ? 'Contact' : pathname === '/faq' ? 'Questions fréquentes' : pathname === '/diplomes' ? 'Certificats' : pathname === '/actualites' ? 'Actualités' : pathname === '/conditions' ? 'Conditions d’utilisation' : 'Confidentialité');
  const isAbout=pathname === '/a-propos'; const contact=pathname === '/contact'; const diplomas=pathname === '/diplomes'; const news=pathname === '/actualites'; const legal=pathname === '/conditions' || pathname === '/confidentialite';
  return <AcademyLayout><PageHeading eyebrow="FABROM ACADÉMIE" title={isAbout ? 'L’apprentissage, sans frontières.' : contact ? 'Parlons de votre avenir.' : diplomas ? 'Votre parcours, reconnu.' : news ? 'La vie de l’académie.' : legal ? pathname === '/conditions' ? 'Conditions d’utilisation' : 'Politique de confidentialité' : 'Vos questions, nos réponses.'} description={isAbout ? 'Depuis Goma, une académie numérique ouverte à toute la francophonie.' : contact ? 'Une question sur votre parcours ou sur une formation ?' : diplomas ? 'Les certificats sont délivrés et vérifiés par l’académie selon les exigences de chaque formation.' : undefined}/><div className="academy-container py-14 min-h-80">{isAbout ? <div className="grid md:grid-cols-2 gap-14"><div><h2 className="text-3xl mb-5">Le savoir est une opportunité.</h2><p className="text-muted-foreground leading-8">FABROM ACADÉMIE s’engage pour un apprentissage accessible, humain et ouvert. Notre ambition est de rapprocher les savoirs des apprenants, en Afrique francophone et au-delà, grâce à la formation en ligne.</p></div><div className="border-l-2 border-primary pl-8 space-y-8">{[['Accessibilité','Apprendre où que vous soyez.'],['Accompagnement','Grandir avec des formateurs engagés.'],['Ouverture','Faire circuler le savoir à travers les frontières.']].map(([title,text]) => <div key={title}><h3 className="text-xl mb-2">{title}</h3><p className="text-muted-foreground">{text}</p></div>)}</div></div> : contact ? <div className="grid md:grid-cols-2 gap-12"><div><MapPin className="text-primary mb-5" size={30}/><h2 className="text-2xl mb-3">Goma, République démocratique du Congo</h2><p className="text-muted-foreground leading-7">Notre équipe vous accompagne dans le choix de votre formation et dans votre parcours.</p><a href="mailto:formation@oredytech.com" className="flex items-center gap-2 text-primary mt-5 break-all"><Mail size={18}/>formation@oredytech.com</a><Button asChild variant="outline" className="mt-6"><a href="https://www.google.com/maps/search/Goma+RDC" rel="noreferrer" target="_blank">Voir Goma sur la carte <ArrowUpRight/></a></Button></div><div><h2 className="text-2xl mb-5">Une question sur vos cours ?</h2><p className="text-muted-foreground leading-7">Retrouvez les réponses aux questions courantes ou accédez à votre espace étudiant.</p><Button asChild className="mt-6"><Link to="/faq">Consulter les questions fréquentes <ArrowRight/></Link></Button></div></div> : diplomas ? <div className="max-w-2xl"><h2 className="text-2xl mb-5">Un certificat associé à votre formation.</h2><p className="text-muted-foreground leading-8">Votre certificat sera disponible lorsque vous aurez terminé toutes les exigences de votre formation. Son statut et son numéro de vérification sont confirmés par l’académie.</p><Button asChild className="mt-7"><Link to="/espace-etudiant/certificats">Mes certificats <ArrowRight/></Link></Button></div> : news ? <p className="text-muted-foreground">Aucune actualité publiée pour le moment.</p> : legal ? <div className="max-w-2xl space-y-5 text-muted-foreground leading-8"><h2 className="text-2xl text-foreground">Informations en cours de validation</h2><p>Les documents officiels de FABROM ACADÉMIE seront publiés ici après validation par l’académie.</p><p>Votre compte, vos inscriptions et votre progression sont gérés par l’académie. Aucun résultat ou certificat n’est délivré automatiquement par cette interface.</p></div> : <div className="max-w-3xl">{faq.map(([question,answer]) => <details className="border-b border-border py-6" key={question}><summary className="font-semibold cursor-pointer">{question}</summary><p className="mt-4 text-muted-foreground leading-7">{answer}</p></details>)}</div>}</div></AcademyLayout>;
}
