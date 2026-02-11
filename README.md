# Mairie de Songon

Site officiel de la Mairie de Songon, District Autonome d'Abidjan, Cote d'Ivoire.

## Tech Stack

- **Vite** + **React 18** + **TypeScript**
- **vite-react-ssg** for static site generation (one HTML file per route)
- **CSS Modules** + **CSS Custom Properties** for styling
- **react-helmet-async** for per-page SEO metadata
- **Google Fonts**: Playfair Display (headings) + Inter (body)

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (included with Node.js)

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:5173` (or the next available port).

## Build

Generate a production-ready static site:

```bash
npm run build
```

This outputs pre-rendered HTML files to the `dist/` directory:

```
dist/
  index.html        # /
  agenda.html        # /agenda
  a-propos.html      # /a-propos
  contact.html       # /contact
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment (Cloudflare Pages)

The project includes a `wrangler.toml` configured for Cloudflare Pages. To deploy:

```bash
npx wrangler pages deploy dist
```

## Project Structure

```
src/
  main.tsx              # SSG entry point
  App.tsx               # Root layout (skip-link, Navbar, Outlet, Footer)
  routes.tsx            # Route definitions
  components/
    layout/             # Navbar, Footer
    ui/                 # Card, Button, SectionTitle, ImagePlaceholder, ScrollReveal
  pages/                # Accueil, Agenda, APropos, Contact
  hooks/                # useScrollReveal, useMediaQuery
  data/                 # news, events, council, villages
  styles/
    global.css          # Design tokens, reset, typography
    animations.css      # Keyframes, scroll-reveal classes
    components/         # CSS Modules per component
public/
  images/               # Site images
  _headers              # Security headers (Cloudflare)
  _redirects            # URL redirect rules (Cloudflare)
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build static site to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
