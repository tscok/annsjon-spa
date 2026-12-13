import { MediaCardType } from 'app/types'

export type GuideName = 'ann' | 'handol' | 'hogasen' | 'storlien' | 'storulvan'

export const guides: MediaCardType<GuideName>[] = [
  {
    body: 'guide.ann',
    id: 'guide-ann',
    media: {
      src: '/images/brushane_steve-dahlfors.jpg',
    },
    name: 'ann',
    subtitle: 'guide.ann.best',
    title: 'Ånn',
    to: '/guide/ann',
  },
  {
    body: 'guide.handol',
    id: 'guide-handol',
    media: {
      position: '50% 10%',
      src: '/images/bergfink_steve-dahlfors.jpg',
    },
    name: 'handol',
    subtitle: 'guide.handol.best',
    title: 'Handöl',
    to: '/guide/handol',
  },
  {
    body: 'guide.hogasen',
    id: 'guide-hogasen',
    media: {
      position: '50% 70%',
      src: '/images/dbeckasin3_steve-dahlfors.jpg',
    },
    name: 'hogasen',
    subtitle: 'guide.hogasen.best',
    title: 'Högåsen',
    to: '/guide/hogasen',
  },
  {
    body: 'guide.storlien',
    id: 'guide-storlien',
    media: {
      src: '/images/dbeckasin_steve-dahlfors.jpg',
    },
    name: 'storlien',
    subtitle: 'guide.storlien.best',
    title: 'Storlien',
    to: '/guide/storlien',
  },
  {
    body: 'guide.storulvan',
    id: 'guide-storulvan',
    media: {
      position: '50% 30%',
      src: '/images/blahake_steve-dahlfors.jpg',
    },
    name: 'storulvan',
    subtitle: 'guide.storulvan.best',
    title: 'Storulvån',
    to: '/guide/storulvan',
  },
]
