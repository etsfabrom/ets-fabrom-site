export type Brand = {
  name: string
  sector: string
  description: string
  url: string
  logo?: string
  accent: string
}

export const brands: Brand[] = [
  {
    name: 'Goma Webradio',
    sector: 'Communication & information',
    description: 'Média numérique dédié à la communication, à l’information et à la diffusion de contenus radiophoniques.',
    url: 'https://gomawebradio.com',
    logo: '/logos/goma-webradio-logo.png',
    accent: '#5ec9ef',
  },
  {
    name: 'Oredy Technologies',
    sector: 'Technologies',
    description: 'Pôle consacré aux solutions numériques, logiciels, plateformes web, applications et innovations technologiques.',
    url: 'https://oredytech.com',
    logo: '/logos/oredy-technologies-logo.png',
    accent: '#2f22aa',
  },
  {
    name: 'FABROM ICD',
    sector: 'Industrie, commerce & distribution',
    description: 'Pôle industriel et commercial des Établissements FABROM : importation, commerce général et distribution de produits.',
    url: 'https://ored.etsfabrom.com',
    logo: '/logos/fabrom-icd-logo.png',
    accent: '#ed7f35',
  },
  {
    name: 'Fabrom Accademie',
    sector: 'Éducation & formation',
    description: 'Plateforme de formation professionnelle 100 % en ligne proposant des parcours numériques accessibles à distance.',
    url: 'https://acca.estfabrom.com',
    accent: '#d71920',
  },
]
