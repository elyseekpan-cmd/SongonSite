import { Outlet } from 'react-router-dom'
import { Helmet, HelmetProvider } from 'react-helmet-async'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

export default function App() {
  return (
    <HelmetProvider>
      <Helmet>
        <html lang="fr" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Mairie de Songon" />
        <meta property="og:locale" content="fr_CI" />
      </Helmet>
      <a href="#main-content" className="skip-link">
        Aller au contenu principal
      </a>
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
    </HelmetProvider>
  )
}
