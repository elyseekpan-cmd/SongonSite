export interface CouncilMember {
  name: string
  role: string
  title: string
}

export const mayor: CouncilMember = {
  name: 'Aloboue GBROU',
  role: 'Depute-Maire',
  title: 'Depute-Maire de la Commune de Songon',
}

export const adjoints: CouncilMember[] = [
  {
    name: 'Giscard Aime Gobe',
    role: '1er Adjoint',
    title: 'Premier Adjoint au Maire',
  },
  {
    name: 'Gran Dandou Timothee',
    role: '2eme Adjoint',
    title: 'Deuxieme Adjoint au Maire',
  },
  {
    name: 'Clautaire Danho Naho',
    role: '3eme Adjoint',
    title: 'Troisieme Adjoint au Maire',
  },
  {
    name: 'Kouassi Yao',
    role: '4eme Adjoint',
    title: 'Quatrieme Adjoint au Maire',
  },
]
