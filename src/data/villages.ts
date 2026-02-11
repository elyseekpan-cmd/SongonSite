export interface Village {
  name: string
  description: string
  highlight: string
}

export const villages: Village[] = [
  {
    name: 'Kassemble',
    description:
      "Chef-lieu de la commune de Songon, Kassemble est le centre administratif et commercial. Fonde par le guerrier Amondu, c'est le coeur historique de la commune.",
    highlight: 'Chef-lieu',
  },
  {
    name: "M'bratte",
    description:
      "Village situe en bordure de la lagune Ebrie, M'bratte est connu pour ses activites de peche et son cadre naturel exceptionnel.",
    highlight: 'Peche & Lagune',
  },
  {
    name: 'Agban',
    description:
      "Village agricole par excellence, Agban contribue significativement a la production vivriaire de la commune avec ses vastes terres fertiles.",
    highlight: 'Agriculture',
  },
  {
    name: 'Dagbe',
    description:
      "Dagbe est un village dynamique qui se distingue par son engagement communautaire et ses initiatives de developpement local.",
    highlight: 'Developpement local',
  },
]
