import { Link } from 'react-router-dom'
import styles from '../../styles/components/Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.accent} />
      <div className={styles.grid}>
        <div>
          <h3 className={styles.heading}>Mairie de Songon</h3>
          <p className={styles.description}>
            Un centre administratif local qui assure la gestion quotidienne des
            affaires municipales. District Autonome d'Abidjan.
          </p>
        </div>

        <div>
          <h3 className={styles.heading}>Liens rapides</h3>
          <ul className={styles.linkList}>
            <li><Link to="/" className={styles.footerLink}>Accueil</Link></li>
            <li><Link to="/agenda" className={styles.footerLink}>Agenda</Link></li>
            <li><Link to="/a-propos" className={styles.footerLink}>A Propos</Link></li>
            <li><Link to="/contact" className={styles.footerLink}>Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className={styles.heading}>Contact</h3>
          <div className={styles.contactItem}>
            <span className={styles.contactIcon}>&#9993;</span>
            <a href="mailto:mairiesongon@gmail.com" className={styles.footerLink}>
              mairiesongon@gmail.com
            </a>
          </div>
          <div className={styles.contactItem}>
            <span className={styles.contactIcon}>&#9742;</span>
            <a href="tel:+2250143578492" className={styles.footerLink}>
              +225 01 43 57 84 92
            </a>
          </div>
          <div className={styles.contactItem}>
            <span className={styles.contactIcon}>&#9875;</span>
            <span>B.P. 85 Songon, Cote d'Ivoire</span>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        &copy; {new Date().getFullYear()} Mairie de Songon. Tous droits reserves.
      </div>
    </footer>
  )
}
