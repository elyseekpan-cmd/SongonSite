export interface NewsItem {
  id: string
  title: string
  summary: string
  date: string
  category: string
  image: string
}

export const news: NewsItem[] = [
  {
    id: '1',
    title: "Journee Internationale des Droits de la Femme",
    summary:
      "L'Honorable Depute-Maire Aloboue GBROU souhaite une excellente Journee Internationale des Droits de la Femme a toutes les femmes de Songon.",
    date: '2025-03-08',
    category: 'Celebration',
    image: '/images/womens-day.jpg',
  },
  {
    id: '2',
    title: 'Transfert des competences aux collectivites territoriales',
    summary:
      "Le venerable senateur Ehui Bernard a conduit une mission du Senat dans le cadre du projet d'evaluation de transfert des competences de l'Etat aux collectivites territoriales a Songon. Le Maire Aloboue GBROU a insiste sur le cas de la salubrite et le manque de budget pour l'enlevement des ordures menageres.",
    date: '2025-03-04',
    category: 'Gouvernance',
    image: '/images/senate-visit.jpg',
  },
  {
    id: '3',
    title: 'Le Maire accueille la Mutuelle Internationale des Pasteurs',
    summary:
      "La Mutuelle Internationale des Pasteurs (MIPASCI) a ete recue par le Depute-Maire. En signe de soutien, le Maire a offert un don de 200 000 FCFA et a promis de doter la MIPASCI d'un bureau et d'un ordinateur d'ici fin 2025.",
    date: '2025-01-29',
    category: 'Social',
    image: '/images/council-meeting.jpg',
  },
  {
    id: '4',
    title: "Arbre de Noel communal",
    summary:
      "La Mairie de Songon a organise un grand arbre de Noel pour les enfants de la commune, avec des activites festives, du maquillage et des cadeaux pour les plus jeunes.",
    date: '2024-12-29',
    category: 'Culture',
    image: 'Arbre de Noel Songon',
  },
  {
    id: '5',
    title: "Bienvenue sur la Mairie de Songon",
    summary:
      "Sous la supervision du Premier Ministre S.E.M Robert BEUGRE MAMBE, la Mairie de Songon est administree par l'Honorable Depute-Maire Aloboue GBROU, determine a servir et a faire prosperer la commune.",
    date: '2024-03-18',
    category: 'Officiel',
    image: 'Inauguration Mairie Songon',
  },
]
