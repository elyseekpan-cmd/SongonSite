import type { RouteRecord } from 'vite-react-ssg'
import App from './App'

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        lazy: () => import('./pages/Accueil'),
      },
      {
        path: 'agenda',
        lazy: () => import('./pages/Agenda'),
      },
      {
        path: 'a-propos',
        lazy: () => import('./pages/APropos'),
      },
      {
        path: 'contact',
        lazy: () => import('./pages/Contact'),
      },
    ],
  },
]
