import { Routes } from '@angular/router';
import { PagesComponent } from './pages.component';

export const pagesRoutes: Routes = [
  {
    path: '',
    component: PagesComponent,
    children: [
      {
        path: 'on-screen',
        loadComponent: () =>
          import('./screen/screen.component').then((c) => c.ScreenComponent),
      },
      {
        path: '',
        redirectTo: 'on-screen',
        pathMatch: 'full',
      },
    ],
  },
];
