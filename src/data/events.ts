export interface Event {
  id: string
  title: string
  date: string
  time: string
  location: string
  category: 'culture' | 'sport' | 'administratif' | 'social' | 'environnement'
  description: string
}

export const events: Event[] = [
  {
    id: '1',
    title: 'Conseil municipal - Session ordinaire',
    date: '2025-03-15',
    time: '09:00',
    location: 'Salle du Conseil, Mairie de Songon',
    category: 'administratif',
    description: "Session ordinaire du conseil municipal. Ordre du jour : budget 2025, projets d'infrastructure.",
  },
  {
    id: '2',
    title: 'Festival culturel de Songon',
    date: '2025-03-22',
    time: '10:00',
    location: 'Place de la Mairie, Kassemble',
    category: 'culture',
    description: 'Festival annuel celebrant la culture et les traditions de Songon. Danses, musique et gastronomie locale.',
  },
  {
    id: '3',
    title: 'Tournoi de football inter-villages',
    date: '2025-04-05',
    time: '14:00',
    location: 'Terrain de sport de Kassemble',
    category: 'sport',
    description: "Tournoi reunissant les equipes des quatre villages de Songon : M'bratte, Agban, Kassemble et Dagbe.",
  },
  {
    id: '4',
    title: 'Journee de reboisement communal',
    date: '2025-04-12',
    time: '07:00',
    location: 'Foret communale de Songon',
    category: 'environnement',
    description: "Journee citoyenne de plantation d'arbres pour la preservation de l'environnement de Songon.",
  },
  {
    id: '5',
    title: "Campagne de vaccination gratuite",
    date: '2025-04-20',
    time: '08:00',
    location: 'Centre de sante de Kassemble',
    category: 'social',
    description: 'Campagne de vaccination gratuite pour les enfants de 0 a 5 ans, organisee avec le soutien du Ministere de la Sante.',
  },
  {
    id: '6',
    title: "Journee portes ouvertes de la Mairie",
    date: '2025-05-03',
    time: '09:00',
    location: 'Mairie de Songon',
    category: 'administratif',
    description: "Decouvrez les services de la mairie et rencontrez vos elus lors de cette journee portes ouvertes.",
  },
  {
    id: '7',
    title: 'Fete des meres - Celebration communale',
    date: '2025-05-25',
    time: '15:00',
    location: 'Foyer des femmes, Kassemble',
    category: 'culture',
    description: "La mairie rend hommage aux meres de Songon avec une ceremonie speciale et des remises de prix.",
  },
  {
    id: '8',
    title: "Course cycliste de Songon",
    date: '2025-06-08',
    time: '06:30',
    location: 'Depart : Place de la Mairie',
    category: 'sport',
    description: "Course cycliste traversant les quatre villages de la commune. Ouverte a tous les residents.",
  },
]

export const categoryLabels: Record<Event['category'], string> = {
  culture: 'Culture',
  sport: 'Sport',
  administratif: 'Administratif',
  social: 'Social',
  environnement: 'Environnement',
}

export const categoryColors: Record<Event['category'], string> = {
  culture: '#9333EA',
  sport: '#2563EB',
  administratif: '#DC2626',
  social: '#059669',
  environnement: '#16A34A',
}
