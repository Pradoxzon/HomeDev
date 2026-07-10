import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Home.Dev',
    loadComponent: () => import('./home/home').then((m) => m.Home)
  },
  {
    path: 'recipes',
    title: 'Recipes',
    loadComponent: () => import('./recipes/recipes').then((m) => m.Recipes)
  }
];
