import { expect, test } from 'vitest'
import { getBreadcrumbs } from './get-breadcrumbs'

const projects = {
  name: 'Projects',
  path: '/projects',
  children: [
    {
      name: 'Great snipe',
      path: '/projects/great-snipe',
      children: [
        { name: 'Background', path: '/projects/great-snipe/background' },
      ],
    },
    { name: 'Ringing', path: '/projects/ringing' },
  ],
}

const names = (pathname: string) =>
  getBreadcrumbs(projects, pathname).map(({ name }) => name)

test('follows the path down the tree', () => {
  expect(names('/projects')).toEqual(['Projects'])
  expect(names('/projects/ringing')).toEqual(['Projects', 'Ringing'])
  expect(names('/projects/great-snipe/background')).toEqual([
    'Projects',
    'Great snipe',
    'Background',
  ])
})

test('stops at a page without a route', () => {
  expect(names('/projects/great-snipe/2004')).toEqual([
    'Projects',
    'Great snipe',
  ])
})

test('matches whole path segments only', () => {
  expect(names('/projects/ringing-2026')).toEqual(['Projects'])
  expect(names('/projects/great-snipe-x/background')).toEqual(['Projects'])
})

test('returns only the crumbs, without children', () => {
  expect(getBreadcrumbs(projects, '/projects/ringing')).toEqual([
    { name: 'Projects', path: '/projects' },
    { name: 'Ringing', path: '/projects/ringing' },
  ])
})
