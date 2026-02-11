import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import Card, { CardBody } from '../components/ui/Card'
import Button from '../components/ui/Button'
import SectionTitle from '../components/ui/SectionTitle'
import ScrollReveal from '../components/ui/ScrollReveal'
import styles from '../styles/components/Contact.module.css'

const hours = [
  { day: 'Lundi', time: '8h00 - 17h00', open: true },
  { day: 'Mardi', time: '8h00 - 17h00', open: true },
  { day: 'Mercredi', time: '8h00 - 17h00', open: true },
  { day: 'Jeudi', time: '8h00 - 17h00', open: true },
  { day: 'Vendredi', time: '8h00 - 17h00', open: true },
  { day: 'Samedi', time: 'Ferme', open: false },
  { day: 'Dimanche', time: 'Ferme', open: false },
]

export function Component() {
  return (
    <>
      <Helmet>
        <title>Contact - Mairie de Songon</title>
        <meta
          name="description"
          content="Contactez la Mairie de Songon. Telephone, email, adresse et horaires d'ouverture."
        />
      </Helmet>

      {/* Page Header */}
      <header className={styles.pageHeader}>
        <div className="container">
          <nav className={styles.breadcrumb} aria-label="Fil d'Ariane">
            <Link to="/" className={styles.breadcrumbLink}>Accueil</Link>
            <span>/</span>
            <span>Contact</span>
          </nav>
          <h1 className={styles.pageTitle}>Contactez-nous</h1>
          <p className={styles.pageDesc}>
            N'hesitez pas a nous contacter pour toute question ou demande
            d'information.
          </p>
        </div>
      </header>

      {/* Contact Content */}
      <section className="section">
        <div className="container">
          <div className={styles.contactGrid}>
            {/* Left: Info */}
            <ScrollReveal direction="left">
              <div className={styles.infoSection}>
                <h2 className={styles.infoTitle}>Informations de contact</h2>

                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>&#9742;</div>
                  <div>
                    <p className={styles.infoLabel}>Telephone</p>
                    <a href="tel:+2250143578492" className={`${styles.infoValue} ${styles.infoLink}`}>
                      +225 01 43 57 84 92
                    </a>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>&#9993;</div>
                  <div>
                    <p className={styles.infoLabel}>Email</p>
                    <a href="mailto:mairiesongon@gmail.com" className={`${styles.infoValue} ${styles.infoLink}`}>
                      mairiesongon@gmail.com
                    </a>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>&#9875;</div>
                  <div>
                    <p className={styles.infoLabel}>Adresse</p>
                    <p className={styles.infoValue}>B.P. 85 Songon, Cote d'Ivoire</p>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div>
                <h3>Horaires d'ouverture</h3>
                <table className={styles.hoursTable}>
                  <thead>
                    <tr>
                      <th>Jour</th>
                      <th>Horaires</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hours.map((h) => (
                      <tr key={h.day}>
                        <td>{h.day}</td>
                        <td className={h.open ? styles.hoursOpen : styles.hoursClosed}>
                          {h.time}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ScrollReveal>

            {/* Right: Form */}
            <ScrollReveal direction="right">
              <Card>
                <CardBody>
                  <h2 style={{ marginBottom: 'var(--space-6)' }}>Envoyez-nous un message</h2>
                  <form
                    className={styles.form}
                    onSubmit={(e) => e.preventDefault()}
                    aria-label="Formulaire de contact"
                  >
                    <div className={styles.formGroup}>
                      <label htmlFor="nom" className={styles.formLabel}>
                        Nom complet <span className={styles.formRequired}>*</span>
                      </label>
                      <input
                        type="text"
                        id="nom"
                        name="nom"
                        className={styles.formInput}
                        required
                        placeholder="Votre nom"
                        aria-required="true"
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label htmlFor="email" className={styles.formLabel}>
                        Email <span className={styles.formRequired}>*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className={styles.formInput}
                        required
                        placeholder="votre@email.com"
                        aria-required="true"
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label htmlFor="sujet" className={styles.formLabel}>
                        Sujet <span className={styles.formRequired}>*</span>
                      </label>
                      <select
                        id="sujet"
                        name="sujet"
                        className={styles.formSelect}
                        required
                        aria-required="true"
                        defaultValue=""
                      >
                        <option value="" disabled>Choisir un sujet</option>
                        <option value="etat-civil">Etat civil</option>
                        <option value="urbanisme">Urbanisme</option>
                        <option value="social">Services sociaux</option>
                        <option value="info">Demande d'information</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>

                    <div className={styles.formGroup}>
                      <label htmlFor="message" className={styles.formLabel}>
                        Message <span className={styles.formRequired}>*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        className={styles.formTextarea}
                        required
                        placeholder="Votre message..."
                        aria-required="true"
                      />
                    </div>

                    <p className={styles.formHint}>
                      Les champs marques d'un * sont obligatoires.
                    </p>

                    <Button type="submit">Envoyer le message</Button>
                  </form>
                </CardBody>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className={`section ${styles.mapSection}`}>
        <div className="container">
          <SectionTitle>Nous trouver</SectionTitle>
          <ScrollReveal>
            <div className={styles.mapPlaceholder}>
              &#128506; Carte de localisation - Songon, Cote d'Ivoire
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
