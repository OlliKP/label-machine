export type Label = {
  name: string;
  genres: string[];
  image: string;
  link: string;
  email?: string | null;
  note?: string | null;
}

export const labels: Label[] = [
  {
    name: 'Hospital Records',
    genres: ['Drum & Bass'],
    image: '/images/hospital.webp',
    link: 'https://www.hospitalrecords.com/',
    email: 'demos@hospitalrecords.com',
    note: null
  },
  {
    name: 'Monstercat',
    genres: ['House', 'Dubstep', 'Trap', 'Drum & Bass'],
    image: '/images/monstercat.webp',
    link: 'https://www.monstercat.com/',
    email: 'demos@monstercat.com',
    note: null
  },
  {
    name: 'UKF',
    genres: ['Drum & Bass', 'Dubstep'],
    image: '/images/ukf.webp',
    link: 'https://ukf.com/',
    email: null,
    note: 'Bruger upload formular på website: https://ukf.com/demos'
  },
]
