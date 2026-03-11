import {Routes} from '@angular/router';
import {authGuard} from './core/guards/auth.guard';
import {adminGuard} from './core/guards/admin.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component').then(m => m.LoginComponent),
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/layout/layout.component').then(m => m.LayoutComponent),
    children: [
      {
        path: 'business-cards',
        loadComponent: () =>
          import('./pages/business-cards/business-cards.component').then(m => m.BusinessCardsComponent),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./pages/profile/profile.component').then(m => m.ProfileComponent),
      },
      {
        path: 'users',
        canActivate: [adminGuard],
        loadComponent: () =>
          import('./pages/users/users.component').then(m => m.UsersComponent),
      },
      {path: '', redirectTo: 'business-cards', pathMatch: 'full'},
    ],
  },
  {path: '**', redirectTo: '/business-cards'},
];
