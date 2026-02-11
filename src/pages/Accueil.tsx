import { Helmet } from 'react-helmet-async'
import Button from '../components/ui/Button'
import Card, { CardBody } from '../components/ui/Card'
import SectionTitle from '../components/ui/SectionTitle'
import ImagePlaceholder from '../components/ui/ImagePlaceholder'
import ScrollReveal from '../components/ui/ScrollReveal'
import { news } from '../data/news'
import styles from '../styles/components/Accueil.module.css'

const quickLinks = [
  { icon: '\u{1F3DB}', title: 'Etat Civil', desc: "Demandes d'actes de naissance, mariage et deces." },
  { icon: '\u{1F4CB}', title: 'Urbanisme', desc: 'Permis de construire et autorisations.' },
  { icon: '\u{1F91D}', title: 'Services Sociaux', desc: 'Aide sociale et accompagnement des familles.' },
]

const projects = [
  {
    label: 'Infrastructure',
    title: 'Autoroute Yopougon-Songon',
    desc: "Un projet majeur de desenclavement qui va transformer l'accessibilite de la commune et stimuler le developpement economique.",
    image: 'Projet autoroute',
  },
  {
    label: 'Sante',
    title: 'Centre de transfusion sanguine',
    desc: "Construction d'un centre moderne de transfusion sanguine pour ameliorer l'acces aux soins de sante des populations.",
    image: 'Centre de sante',
  },
  {
    label: 'Habitat',
    title: 'Programme de logements sociaux',
    desc: "Un programme ambitieux visant a offrir des logements decents et abordables aux familles de la commune.",
    image: 'Logements sociaux',
  },
]

const stats = [
  { number: '4', label: 'Villages' },
  { number: '50 000+', label: 'Habitants' },
  { number: '15+', label: 'Projets en cours' },
  { number: '5', label: "Annees d'engagement" },
]

export function Component() {
  return (
    <>
      <Helmet>
        <title>Mairie de Songon - Commune de Songon, Cote d'Ivoire</title>
        <meta
          name="description"
          content="Site officiel de la Mairie de Songon, District Autonome d'Abidjan. Decouvrez les services municipaux, actualites et projets de developpement de la commune."
        />
      </Helmet>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <p className={styles.heroSubtitle}>Commune de Songon</p>
          <h1 className={styles.heroTitle}>
            Bienvenue a la Mairie de Songon
          </h1>
          <p className={styles.heroDesc}>
            Une croissance et un avenir durable pour la commune de Songon,
            District Autonome d'Abidjan.
          </p>
          <div className={styles.heroCtas}>
            <Button to="/contact">Nous contacter</Button>
            <Button to="/a-propos" variant="outline">
              Decouvrir Songon
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className={`section ${styles.quickLinks}`}>
        <div className="container">
          <SectionTitle subtitle="Accedez rapidement a nos principaux services">
            Nos Services
          </SectionTitle>
          <div className={styles.quickLinksGrid}>
            {quickLinks.map((item, i) => (
              <ScrollReveal key={item.title} delay={i + 1}>
                <Card>
                  <CardBody>
                    <div className={styles.quickLinkCard}>
                      <div className={styles.quickLinkIcon}>{item.icon}</div>
                      <h3 className={styles.quickLinkTitle}>{item.title}</h3>
                      <p className={styles.quickLinkDesc}>{item.desc}</p>
                    </div>
                  </CardBody>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mot du Maire */}
      <section className={`section ${styles.welcome}`}>
        <div className="container">
          <div className={styles.welcomeGrid}>
            <ScrollReveal direction="left">
              <img
                src="/images/womens-day.jpg"
                alt="L'Honorable Depute-Maire Aloboue GBROU"
                style={{ width: '100%', maxHeight: '560px', height: 'auto', borderRadius: 'var(--radius-lg)', aspectRatio: '4/5', objectFit: 'cover' }}
              />
            </ScrollReveal>
            <ScrollReveal direction="right">
              <p className={styles.welcomeLabel}>Mot du Depute-Maire</p>
              <h2 className={styles.welcomeTitle}>
                Determine a servir et a faire prosperer Songon
              </h2>
              <p className={styles.welcomeText}>
                Chers concitoyens, sous la supervision du Premier Ministre
                de la Republique, Chef du Gouvernement, S.E.M Robert BEUGRE
                MAMBE, la Mairie de Songon est au service de chaque
                habitant de notre commune.
              </p>
              <p className={styles.welcomeText}>
                Notre vision est claire : faire de Songon une commune de
                croissance et d'avenir durable, ou chaque citoyen trouve sa
                place et contribue a l'essor collectif. Suivez-nous pour
                rester informes des actualites locales, des initiatives et
                des projets passionnants.
              </p>
              <p className={styles.welcomeSignature}>
                Honorable Aloboue GBROU, Depute-Maire de Songon
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Actualites */}
      <section className={`section ${styles.news}`}>
        <div className="container">
          <SectionTitle subtitle="Restez informe des dernieres nouvelles de votre commune">
            Actualites
          </SectionTitle>
          <div className={styles.newsGrid}>
            {news.slice(0, 3).map((item, i) => (
              <ScrollReveal key={item.id} delay={i + 1}>
                <Card>
                  {item.image.startsWith('/') ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{ width: '100%', maxHeight: '220px', height: 'auto', aspectRatio: '16/9', objectFit: 'cover' }}
                    />
                  ) : (
                    <ImagePlaceholder alt={item.image} />
                  )}
                  <CardBody>
                    <span className={styles.newsCategory}>{item.category}</span>
                    <h3 className={styles.newsTitle}>{item.title}</h3>
                    <p className={styles.newsSummary}>{item.summary}</p>
                    <time className={styles.newsDate} dateTime={item.date}>
                      {new Date(item.date).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </time>
                  </CardBody>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Projets */}
      <section className={`section ${styles.projects}`}>
        <div className="container">
          <SectionTitle subtitle="Les grands chantiers pour l'avenir de notre commune">
            Projets de developpement
          </SectionTitle>
          {projects.map((project, i) => (
            <ScrollReveal
              key={project.title}
              direction={i % 2 === 0 ? 'left' : 'right'}
            >
              <div className={styles.projectItem}>
                <div>
                  <p className={styles.projectLabel}>{project.label}</p>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectDesc}>{project.desc}</p>
                </div>
                <img
                  src={i === 0 ? '/images/senate-visit.jpg' : i === 1 ? '/images/council-meeting.jpg' : '/images/LogementsSociaux.JPG'}
                  alt={project.image}
                  style={{ width: '100%', maxWidth: '400px', maxHeight: '300px', height: 'auto', borderRadius: 'var(--radius-lg)', aspectRatio: '4/3', objectFit: 'cover' }}
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Chiffres Cles */}
      <section className={`section ${styles.stats}`}>
        <div className="container">
          <div className={styles.statsGrid}>
            {stats.map((stat) => (
              <ScrollReveal key={stat.label}>
                <div>
                  <div className={styles.statNumber}>{stat.number}</div>
                  <div className={styles.statLabel}>{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
