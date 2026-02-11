import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import Card, { CardBody } from '../components/ui/Card'
import SectionTitle from '../components/ui/SectionTitle'
import ImagePlaceholder from '../components/ui/ImagePlaceholder'
import ScrollReveal from '../components/ui/ScrollReveal'
import { mayor, adjoints } from '../data/council'
import { villages } from '../data/villages'
import styles from '../styles/components/APropos.module.css'

const infrastructure = [
  { icon: '\u{1F3EB}', title: 'Ecoles', desc: 'Etablissements scolaires publics et prives pour tous les niveaux.' },
  { icon: '\u{1F3E5}', title: 'Centres de sante', desc: 'Infrastructures sanitaires pour le bien-etre des populations.' },
  { icon: '\u{1F6E3}', title: 'Routes', desc: "Reseau routier en cours de modernisation pour desenclaver la commune." },
  { icon: '\u{1F4A7}', title: 'Eau & Assainissement', desc: "Projets d'adduction d'eau et d'assainissement en cours." },
]

export function Component() {
  return (
    <>
      <Helmet>
        <title>A Propos - Mairie de Songon</title>
        <meta
          name="description"
          content="Decouvrez l'histoire, le conseil municipal, les villages et l'infrastructure de la commune de Songon."
        />
      </Helmet>

      {/* Page Header */}
      <header className={styles.pageHeader}>
        <div className="container">
          <nav className={styles.breadcrumb} aria-label="Fil d'Ariane">
            <Link to="/" className={styles.breadcrumbLink}>Accueil</Link>
            <span>/</span>
            <span>A Propos</span>
          </nav>
          <h1 className={styles.pageTitle}>A Propos de Songon</h1>
          <p className={styles.pageDesc}>
            Decouvrez l'histoire, la gouvernance et le patrimoine de notre commune.
          </p>
        </div>
      </header>

      {/* History */}
      <section className={`section ${styles.history}`}>
        <div className="container">
          <SectionTitle subtitle="Des origines a aujourd'hui">
            Notre Histoire
          </SectionTitle>
          <div className={styles.historyGrid}>
            <ScrollReveal direction="left">
              <p className={styles.historyText}>
                L'histoire de Songon remonte a l'epoque du guerrier Amondu, qui
                decouvrit des terres fertiles pres de la lagune Ebrie. Emerveille
                par la richesse de ces terres, il fonda le village de Kassemble,
                qui devint le chef-lieu de la commune.
              </p>
              <p className={styles.historyText}>
                Au fil des siecles, d'autres villages se sont developpes autour
                de Kassemble : M'bratte, Agban et Dagbe. Ensemble, ces quatre
                villages forment la commune de Songon, une collectivite riche de
                diversite culturelle et de traditions ancestrales.
              </p>
              <p className={styles.historyText}>
                Aujourd'hui, Songon est une commune en pleine expansion, situee
                aux portes d'Abidjan, qui concilie modernite et preservation de
                son patrimoine culturel.
              </p>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <img
                src="/images/senate-visit.jpg"
                alt="Conseil municipal de Songon"
                style={{ width: '100%', borderRadius: 'var(--radius-lg)', aspectRatio: '4/3', objectFit: 'cover' }}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Geography */}
      <section className={`section ${styles.geography}`}>
        <div className="container">
          <SectionTitle subtitle="Une situation geographique privilegiee">
            Geographie
          </SectionTitle>
          <div className={styles.geoContent}>
            <ScrollReveal>
              <p className={styles.geoText}>
                La commune de Songon est bordee par la lagune Ebrie, offrant un
                cadre naturel exceptionnel. Situee a l'ouest d'Abidjan, elle
                beneficie d'une position strategique qui en fait un pole de
                developpement majeur de la region. Ses terres fertiles et son
                acces a la lagune en font un territoire aux multiples atouts
                economiques.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Conseil Municipal */}
      <section className={`section ${styles.council}`}>
        <div className="container">
          <SectionTitle subtitle="L'equipe municipale au service des citoyens">
            Conseil Municipal
          </SectionTitle>

          {/* Mayor */}
          <ScrollReveal>
            <div className={styles.mayorCard}>
              <img
                src="/images/womens-day.jpg"
                alt={`Photo de ${mayor.name}`}
                style={{ width: '100%', borderRadius: 'var(--radius-lg)', aspectRatio: '3/4', objectFit: 'cover', objectPosition: 'top' }}
              />
              <div className={styles.mayorInfo}>
                <h3>{mayor.name}</h3>
                <p className={styles.mayorRole}>{mayor.title}</p>
                <p className={styles.mayorDesc}>
                  Sous la supervision du Premier Ministre S.E.M Robert BEUGRE
                  MAMBE, l'Honorable Depute-Maire Aloboue GBROU est determine
                  a servir et a faire prosperer la commune de Songon. Sa vision :
                  une croissance et un avenir durable pour tous les habitants.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Adjoints */}
          <div className={styles.adjointsGrid}>
            {adjoints.map((adj, i) => (
              <ScrollReveal key={adj.name} delay={i + 1}>
                <Card className={styles.adjointCard}>
                  <ImagePlaceholder alt={`Photo de ${adj.name}`} aspectRatio="1/1" />
                  <CardBody>
                    <h4>{adj.name}</h4>
                    <p className={styles.adjointRole}>{adj.role}</p>
                  </CardBody>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Villages */}
      <section className={`section ${styles.villages}`}>
        <div className="container">
          <SectionTitle subtitle="Les quatre villages qui composent notre commune">
            Nos Villages
          </SectionTitle>
          <div className={styles.villagesGrid}>
            {villages.map((village, i) => (
              <ScrollReveal key={village.name} delay={i + 1}>
                <Card>
                  <ImagePlaceholder alt={`Village de ${village.name}`} />
                  <CardBody>
                    <span className={styles.villageHighlight}>{village.highlight}</span>
                    <h3 className={styles.villageName}>{village.name}</h3>
                    <p className={styles.villageDesc}>{village.description}</p>
                  </CardBody>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure */}
      <section className={`section ${styles.infra}`}>
        <div className="container">
          <SectionTitle subtitle="Les equipements au service de la population">
            Infrastructure
          </SectionTitle>
          <div className={styles.infraGrid}>
            {infrastructure.map((item, i) => (
              <ScrollReveal key={item.title} delay={i + 1}>
                <Card>
                  <CardBody>
                    <div className={styles.infraCard}>
                      <div className={styles.infraIcon}>{item.icon}</div>
                      <h3 className={styles.infraTitle}>{item.title}</h3>
                      <p className={styles.infraDesc}>{item.desc}</p>
                    </div>
                  </CardBody>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
