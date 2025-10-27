import { Routes } from '@angular/router';
import { Lander } from './landing-pages/lander/lander';

export const routes: Routes = [
  {
    path: '/23',
    component: Lander,
    title: 'Home - Welcome'
  },
  {
    path: 'lander',
    component: Lander,
    title: 'Landing Page'
  },

];
