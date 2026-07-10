import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Home.Dev',
    loadComponent: () => import('./app').then((m) => m.App)
  }
];
