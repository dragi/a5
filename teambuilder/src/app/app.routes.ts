import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Browse | Team Builder',
    loadComponent: () => import('./pages/browse/browse').then((m) => m.Browse),
  },
  {
    path: 'pokemon/:name',
    title: 'Details | Team Builder',
    loadComponent: () => import('./pages/detail/detail').then((m) => m.Detail),
  },
  {
    path: 'team',
    title: 'My Team | Team Builder',
    loadComponent: () => import('./pages/team/team').then((m) => m.Team),
  },
  {
    path: '**',
    redirectTo: '',
  },
];