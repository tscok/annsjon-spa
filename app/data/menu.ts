import { RouteData } from 'app/types'

export const routes: RouteData[] = [
  {
    name: 'home',
    path: '/',
  },
  {
    name: 'iba',
    path: '/iba',
  },
  {
    name: 'projects',
    path: '/projects',
    children: [
      {
        name: 'projects.great-snipe',
        path: '/projects/great-snipe',
        children: [
          {
            name: 'projects.great-snipe.background',
            path: '/projects/great-snipe/background',
          },
        ],
      },
      {
        name: 'projects.surveys',
        path: '/projects/surveys',
      },
      {
        name: 'projects.ringing',
        path: '/projects/ringing',
      },
    ],
  },
  {
    name: 'volunteer',
    path: '/volunteer',
    children: [
      { name: 'volunteer.application', path: '/volunteer/application' },
      { name: 'volunteer.mountainfit', path: '/volunteer/mountainfit' },
      { name: 'volunteer.information', path: '/volunteer/information' },
    ],
  },
  {
    name: 'guide',
    path: '/guide',
    children: [
      { name: 'guide.handol', path: '/guide/handol' },
      { name: 'guide.hogasen', path: '/guide/hogasen' },
      { name: 'guide.storlien', path: '/guide/storlien' },
      { name: 'guide.storulvan', path: '/guide/storulvan' },
      { name: 'guide.ann', path: '/guide/ann' },
    ],
  },
  {
    name: 'reports',
    path: '/reports',
    children: [
      { name: 'reports.press-release', path: '/reports/press-release' },
    ],
  },
  {
    name: 'about',
    path: '/about',
    children: [
      { name: 'about.membership', path: '/about/membership' },
      { name: 'about.support', path: '/about/support' },
    ],
  },
]
