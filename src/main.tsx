import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, NavLink, Route, Routes, Link, useLocation } from 'react-router-dom'
import { brands } from './data/brands'
import './styles.css'

const email = 'etsfabrom@gmail.com'
const phone = '+243 907 484 397'

type WordPressPost = {
  id: number
  slug: string
  link: string
  date: string
  title: { rendered: string }
  excerpt: { rendered: string }
  _embedded?: {
    'wp:featuredmedia'?: Array<{ source_url?: string; alt_text?: string }>
  }
}

function decodeHtml(value: string) {
  const element = document.createElement('textarea')
  element.innerHTML = value
  return element.value
}

function plainText(value: string) {
  return decodeHtml(value).replace(/<[^>]*>/g, '').trim()
}

function MaterialIcon({ name }: { name: string }) {
  return <span className="material-symbols-outlined" aria-hidden="true">{name}</span>
}

function Header() {
  return (
    <header className="header">
      <Link className="brand" to="/" aria-label="Accueil ETS FABROM">
        <img src="/logos/fabrom-logo.png" alt="ETS FABROM" />
        <span>ETS FABROM</span>
      </Link>
      <input id="nav-toggle" className="nav-toggle" type="checkbox" />
      <label className="nav-button" htmlFor="nav-toggle" aria-label="Ouvrir le menu">
        <MaterialIcon name="menu" />
      </label>
      <nav className="nav" aria-label="Navigation principale">
        <NavLink to="/" end>Accueil</NavLink>
        <NavLink to="/a-propos">À propos</NavLink>
        <NavLink to="/activites">Nos activités</NavLink>
        <NavLink to="/marques">Nos marques</NavLink>
        <NavLink to="/partenariats">Partenariats</NavLink>
        <NavLink to="/actualites">Actualités</NavLink>
        <Link className="nav-cta" to="/contact">Nous contacter</Link>
      </nav>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Link className="footer-brand" to="/" aria-label="Accueil ETS FABROM">
            <img className="footer-logo" src="/logos/fabrom-logo.png" alt="" />
            <span>ETS FABROM</span>
          </Link>
          <p>Un établissement, plusieurs expertises, une même vision.</p>
        </div>
        <div>
          <h2>Navigation</h2>
          <Link to="/a-propos">À propos</Link>
          <Link to="/activites">Nos activités</Link>
          <Link to="/marques">Nos marques</Link>
          <Link to="/actualites">Actualités</Link>
        </div>
        <div>
          <h2>Nos pôles</h2>
          {brands.map((brand) => <a key={brand.name} href={brand.url} target="_blank" rel="noreferrer">{brand.name}</a>)}
        </div>
        <div>
          <h2>Contact</h2>
          <p>Avenue Osso N°14, Quartier Virunga<br />Goma, Nord-Kivu, RDC</p>
          <a href={`mailto:${email}`}>{email}</a>
          <a href="tel:+243907484397">{phone}</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Établissements Fabrice Oredy Musanda — ETS FABROM</p>
        <p>RCCM : CD/KNM/RCCM/26-A-02595 · ID National : 01-G4701-N00001R</p>
      </div>
    </footer>
  )
}

function SectionTitle({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
  )
}

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <span className="hero-kicker">ÉTABLISSEMENTS FABRICE OREDY MUSANDA</span>
          <h1>Plusieurs secteurs.<br /><em>Une même ambition.</em></h1>
          <p>À Goma, les Établissements FABROM développent des activités complémentaires dans la communication, les technologies, le commerce et l’éducation.</p>
          <div className="actions">
            <Link className="button primary" to="/activites">Découvrir nos activités <MaterialIcon name="arrow_forward" /></Link>
            <Link className="button secondary" to="/contact">Contacter ETS FABROM</Link>
          </div>
        </div>
        <div className="hero-panel" aria-label="Pôles d'activités ETS FABROM">
          <span className="panel-label">NOS PÔLES D’ACTIVITÉS</span>
          <div className="hero-poles">
            {brands.map((brand, index) => (
              <div className="hero-pole" key={brand.name}>
                <span>0{index + 1}</span>
                <strong>{brand.name}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="intro-section">
        <div className="intro-number">EST. <strong>2026</strong></div>
        <div>
          <SectionTitle eyebrow="Qui sommes-nous ?" title="Une structure multisectorielle au cœur du développement." />
          <p className="lead">ETS FABROM coordonne plusieurs activités économiques, technologiques, médiatiques, commerciales et éducatives à Goma, en République démocratique du Congo.</p>
          <Link className="text-link" to="/a-propos">En savoir plus <MaterialIcon name="arrow_outward" /></Link>
        </div>
      </section>

      <section className="poles-section">
        <SectionTitle eyebrow="Nos pôles" title="Quatre expertises complémentaires." intro="Chaque marque possède son identité tout en participant à une même vision institutionnelle." />
        <div className="brand-grid">
          {brands.map((brand) => (
            <article className="brand-card" key={brand.name} style={{ '--accent': brand.accent } as React.CSSProperties}>
              <div className="brand-logo-wrap">
                {brand.logo ? <img src={brand.logo} alt={`Logo ${brand.name}`} /> : <span className="text-mark">{brand.name}</span>}
              </div>
              <span className="brand-sector">{brand.sector}</span>
              <h3>{brand.name}</h3>
              <p>{brand.description}</p>
              <a className="text-link" href={brand.url} target="_blank" rel="noreferrer">Découvrir <MaterialIcon name="arrow_outward" /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="vision-section">
        <div>
          <SectionTitle eyebrow="Notre vision" title="Construire aujourd’hui les solutions de demain." />
          <p>Développer des activités durables, encourager l’innovation et créer de nouvelles opportunités économiques pour les entreprises et les communautés du Nord-Kivu.</p>
        </div>
        <div className="values">
          {[
            ['diversity_3', 'Diversité des compétences'],
            ['rocket_launch', 'Esprit entrepreneurial'],
            ['lightbulb', 'Innovation'],
            ['hub', 'Activités complémentaires'],
          ].map(([icon, label]) => (
            <div className="value" key={label}><MaterialIcon name={icon} /><span>{label}</span></div>
          ))}
        </div>
      </section>

      <section className="partnership-band">
        <span className="eyebrow">Partenariats</span>
        <h2>Construisons des projets utiles ensemble.</h2>
        <Link className="button light" to="/partenariats">Devenir partenaire <MaterialIcon name="arrow_forward" /></Link>
      </section>
    </main>
  )
}

function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return <section className="page-hero"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{intro}</p></section>
}

function About() {
  return <main>
    <PageHero eyebrow="À propos" title="Une vision commune, plusieurs expertises." intro="Une organisation multisectorielle fondée sur l’entrepreneuriat, la complémentarité et l’innovation." />
    <section className="content-section">
      <div className="content-block"><span className="eyebrow">Notre identité</span><h2>Établissements Fabrice Oredy Musanda</h2><p>ETS FABROM est un établissement multisectoriel basé à Goma. Il développe et coordonne des activités commerciales, industrielles, technologiques, médiatiques et éducatives sous plusieurs marques.</p></div>
      <div className="mission-grid">
        <article><span>01</span><h3>Notre mission</h3><p>Créer et développer des solutions concrètes adaptées aux besoins des particuliers, entreprises et institutions.</p></article>
        <article><span>02</span><h3>Notre vision</h3><p>Contribuer durablement à l’innovation, à l’entrepreneuriat et au développement économique du Nord-Kivu et de la RDC.</p></article>
        <article><span>03</span><h3>Nos valeurs</h3><p>Professionnalisme, innovation, engagement, complémentarité et responsabilité.</p></article>
      </div>
    </section>
  </main>
}

function Activities() {
  return <main>
    <PageHero eyebrow="Nos activités" title="Des pôles reliés par une même ambition." intro="Quatre domaines d’expertise qui se renforcent mutuellement." />
    <section className="brand-list">
      {brands.map((brand, index) => (
        <article className="brand-row" key={brand.name}>
          <div className="brand-row-index">0{index + 1}</div>
          <div className="brand-row-logo">{brand.logo ? <img src={brand.logo} alt={`Logo ${brand.name}`} /> : <strong>{brand.name}</strong>}</div>
          <div><span className="brand-sector">{brand.sector}</span><h2>{brand.name}</h2><p>{brand.description}</p></div>
          <a className="circle-link" href={brand.url} target="_blank" rel="noreferrer" aria-label={`Visiter ${brand.name}`}><MaterialIcon name="arrow_outward" /></a>
        </article>
      ))}
    </section>
  </main>
}

function Brands() {
  return <main>
    <PageHero eyebrow="Nos marques" title="Des identités distinctes, une même maison." intro="Découvrez les marques et pôles d’activités associés à ETS FABROM." />
    <section className="brand-gallery">
      {brands.map((brand) => (
        <article key={brand.name}>
          <div className="gallery-logo">{brand.logo ? <img src={brand.logo} alt={`Logo ${brand.name}`} /> : <strong>{brand.name}</strong>}</div>
          <span className="brand-sector">{brand.sector}</span><h2>{brand.name}</h2>
          <p>{brand.description}</p>
          <a className="text-link" href={brand.url} target="_blank" rel="noreferrer">Visiter le site <MaterialIcon name="arrow_outward" /></a>
        </article>
      ))}
    </section>
  </main>
}

function Partnerships() {
  return <main>
    <PageHero eyebrow="Partenariats" title="Créer ensemble des opportunités durables." intro="ETS FABROM accueille les collaborations commerciales, technologiques, médiatiques, éducatives et institutionnelles." />
    <section className="content-section">
      <div className="partnership-types">
        {['Partenariats commerciaux', 'Partenariats technologiques', 'Partenariats médiatiques', 'Partenariats éducatifs', 'Investissement et développement'].map((item, i) => <article key={item}><span>0{i + 1}</span><h3>{item}</h3></article>)}
      </div>
      <ContactForm subject="Demande de partenariat" />
    </section>
  </main>
}

function News() {
  const [posts, setPosts] = React.useState<WordPressPost[]>([])
  const [loading, setLoading] = React.useState(true)
  const [apiAvailable, setApiAvailable] = React.useState(true)

  React.useEffect(() => {
    const controller = new AbortController()

    async function loadPosts() {
      try {
        const response = await fetch('https://etsfabrom.com/wp-json/wp/v2/posts?_embed&per_page=12', {
          signal: controller.signal,
        })
        if (!response.ok) throw new Error(`WordPress API: ${response.status}`)
        const data = await response.json()
        if (!Array.isArray(data)) throw new Error('Réponse WordPress invalide')
        setPosts(data)
        setApiAvailable(true)
      } catch (error) {
        if (!controller.signal.aborted) setApiAvailable(false)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadPosts()
    return () => controller.abort()
  }, [])

  return <main>
    <PageHero eyebrow="Actualités" title="Les dernières nouvelles de l’établissement." intro="Informations institutionnelles et activités des pôles ETS FABROM." />
    <section className="news-section">
      {loading && <div className="news-status" role="status">Chargement des actualités...</div>}
      {!loading && !apiAvailable && (
        <div className="news-status">
          <span className="brand-sector">Actualités</span>
          <h2>Le flux WordPress est actuellement indisponible.</h2>
          <p>Les articles apparaîtront automatiquement dès que l’API REST de <strong>etsfabrom.com</strong> sera accessible.</p>
        </div>
      )}
      {!loading && apiAvailable && posts.length === 0 && (
        <div className="news-status"><h2>Aucun article publié pour le moment.</h2></div>
      )}
      {!loading && posts.length > 0 && (
        <div className="news-grid">
          {posts.map((post) => {
            const featured = post._embedded?.['wp:featuredmedia']?.[0]
            const date = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(post.date))
            return (
              <article className="news-card" key={post.id}>
                <a className="news-image" href={post.link} target="_blank" rel="noreferrer">
                  {featured?.source_url
                    ? <img src={featured.source_url} alt={featured.alt_text || plainText(post.title.rendered)} loading="lazy" />
                    : <img src="/logos/fabrom-logo.png" alt="" loading="lazy" />}
                </a>
                <div className="news-card-content">
                  <time dateTime={post.date}>{date}</time>
                  <h2>{plainText(post.title.rendered)}</h2>
                  <p>{plainText(post.excerpt.rendered)}</p>
                  <a className="text-link" href={post.link} target="_blank" rel="noreferrer">Lire l’article <MaterialIcon name="arrow_outward" /></a>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  </main>
}

function ContactForm({ subject = 'Demande d’information' }: { subject?: string }) {
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const body = `Nom: ${form.get('name')}\nE-mail: ${form.get('email')}\nTéléphone: ${form.get('phone') || 'Non renseigné'}\n\n${form.get('message')}`
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(String(form.get('subject') || subject))}&body=${encodeURIComponent(body)}`
  }
  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <h2>{subject}</h2>
      <label>Nom complet<input name="name" required autoComplete="name" /></label>
      <label>Adresse e-mail<input name="email" type="email" required autoComplete="email" /></label>
      <label>Téléphone (facultatif)<input name="phone" type="tel" autoComplete="tel" /></label>
      <label>Objet<input name="subject" defaultValue={subject} required /></label>
      <label>Message<textarea name="message" rows={6} required /></label>
      <button className="button primary" type="submit">Envoyer par e-mail <MaterialIcon name="send" /></button>
      <small>Le formulaire ouvre votre application de messagerie afin d’envoyer le message directement à ETS FABROM.</small>
    </form>
  )
}

function Contact() {
  return <main>
    <PageHero eyebrow="Contact" title="Échangeons autour de vos projets." intro="Notre équipe est disponible pour les demandes commerciales, institutionnelles et partenariales." />
    <section className="contact-section">
      <div className="contact-details">
        <h2>Établissements Fabrice Oredy Musanda</h2>
        <a href="mailto:etsfabrom@gmail.com"><MaterialIcon name="mail" />etsfabrom@gmail.com</a>
        <a href="mailto:contact@estfabrom.com"><MaterialIcon name="mail" />contact@estfabrom.com</a>
        <a href="tel:+243907484397"><MaterialIcon name="phone" />{phone}</a>
        <p><MaterialIcon name="location_on" />Avenue Osso N°14, Quartier Virunga, Goma, Nord-Kivu, RDC</p>
        <a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Avenue+Osso+14+Goma+RDC" target="_blank" rel="noreferrer">Voir sur Google Maps <MaterialIcon name="arrow_outward" /></a>
      </div>
      <ContactForm />
    </section>
  </main>
}

function NotFound() {
  return <main className="not-found"><span>404</span><h1>Page introuvable</h1><p>Cette page n’existe pas ou a été déplacée.</p><Link className="button primary" to="/">Retour à l’accueil</Link></main>
}

function ScrollToTop() {
  const { pathname } = useLocation()
  React.useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/a-propos" element={<About />} />
        <Route path="/activites" element={<Activities />} />
        <Route path="/marques" element={<Brands />} />
        <Route path="/partenariats" element={<Partnerships />} />
        <Route path="/actualites" element={<News />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode><App /></React.StrictMode>,
)
