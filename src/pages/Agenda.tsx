import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import Card, { CardBody } from '../components/ui/Card'
import ScrollReveal from '../components/ui/ScrollReveal'
import { events, categoryLabels, categoryColors } from '../data/events'
import type { Event } from '../data/events'
import styles from '../styles/components/Agenda.module.css'

const categories: Array<Event['category'] | 'all'> = [
  'all',
  'culture',
  'sport',
  'administratif',
  'social',
  'environnement',
]

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function Component() {
  const [activeFilter, setActiveFilter] = useState<Event['category'] | 'all'>('all')

  const filtered =
    activeFilter === 'all'
      ? events
      : events.filter((e) => e.category === activeFilter)

  return (
    <>
      <Helmet>
        <title>Agenda - Mairie de Songon</title>
        <meta
          name="description"
          content="Consultez l'agenda des evenements de la commune de Songon : conseil municipal, festivals, sport, environnement."
        />
      </Helmet>

      {/* Page Header */}
      <header className={styles.pageHeader}>
        <div className="container">
          <nav className={styles.breadcrumb} aria-label="Fil d'Ariane">
            <Link to="/" className={styles.breadcrumbLink}>Accueil</Link>
            <span>/</span>
            <span>Agenda</span>
          </nav>
          <h1 className={styles.pageTitle}>Agenda</h1>
          <p className={styles.pageDesc}>
            Retrouvez tous les evenements et activites de la commune de Songon.
          </p>
        </div>
      </header>

      {/* Content */}
      <section className="section">
        <div className="container">
          {/* Filters */}
          <div className={styles.filters} role="group" aria-label="Filtrer par categorie">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`${styles.filterPill} ${activeFilter === cat ? styles.active : ''}`}
                onClick={() => setActiveFilter(cat)}
                aria-pressed={activeFilter === cat}
              >
                {cat === 'all' ? 'Tous' : categoryLabels[cat]}
              </button>
            ))}
          </div>

          {/* Timeline */}
          <div className={styles.timeline}>
            {filtered.map((event, i) => (
              <ScrollReveal key={event.id} delay={Math.min(i + 1, 5)}>
                <div className={styles.timelineItem}>
                  <div
                    className={styles.timelineDot}
                    style={{ backgroundColor: categoryColors[event.category] }}
                  />
                  <Card className={styles.eventCard}>
                    <CardBody>
                      <div className={styles.eventMeta}>
                        <time className={styles.eventDate} dateTime={event.date}>
                          {formatDate(event.date)}
                        </time>
                        <span className={styles.eventTime}>{event.time}</span>
                        <span
                          className={styles.eventCategory}
                          style={{ backgroundColor: categoryColors[event.category] }}
                        >
                          {categoryLabels[event.category]}
                        </span>
                      </div>
                      <h3 className={styles.eventTitle}>{event.title}</h3>
                      <p className={styles.eventLocation}>&#128205; {event.location}</p>
                      <p className={styles.eventDesc}>{event.description}</p>
                    </CardBody>
                  </Card>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
