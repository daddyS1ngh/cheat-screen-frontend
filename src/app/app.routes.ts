import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: "pages",
    loadChildren: () => import("./pages/pages.routes").then(m => m.pagesRoutes)
  },
  {
    path: "admin",
    loadChildren: () => import("./admin/admin.routes").then(m => m.adminRoutes)
  },
  {
    path: '',
    redirectTo: '',
    pathMatch: 'full',
  },
];
