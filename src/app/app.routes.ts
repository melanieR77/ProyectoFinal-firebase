import { Routes } from '@angular/router';
import { MainLayoutComponent } from './components/shared/layout/main-layout.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'clientes',
        loadComponent: () => import('./pages/clients-table/clients.component').then(m => m.ClientsComponent)
      },
      {
        path: 'clientes-panel',
        loadComponent: () => import('./pages/clients-cards/clients-cards.component').then(m => m.ClientsCardsComponent)
      },
      {
        path: 'perfil',
        loadComponent: () => import('./pages/profile/profile-edit.component').then(m => m.ProfileEditComponent)
      },
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
