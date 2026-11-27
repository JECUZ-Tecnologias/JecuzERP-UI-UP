import { Routes } from '@angular/router';
import { Layout } from './layout/layout';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', loadComponent: () => import('./pages/home/home').then(m => m.Home) },
      { path: 'news', loadComponent: () => import('./pages/news/news').then(m => m.News) },
      { path: 'events', loadComponent: () => import('./pages/events/events').then(m => m.Events) },
      { path: 'calendar', loadComponent: () => import('./pages/calendar/calendar').then(m => m.Calendar) },
      { path: 'useful-links', loadComponent: () => import('./pages/useful-links/useful-links').then(m => m.UsefulLinks) },
    ]
  }
];
