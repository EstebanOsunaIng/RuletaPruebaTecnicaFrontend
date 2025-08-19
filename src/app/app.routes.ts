import { Routes } from '@angular/router';
import { LoginComponent } from './pages/public/login/login';
import { RegisterComponent } from './pages/public/register/register';
import { ListAdmin } from './pages/private/admin/list-admin/list-admin';
import { authGuard } from './guards/auth-guard';
import { Dashboard } from './pages/private/dashboard/dashboard';
import { adminGuard } from './guards/admin-guard';
import { NewAdmin } from './pages/private/admin/new-admin/new-admin';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: Dashboard, canActivate: [ authGuard ] },
  { path: 'dashboard/cvs/new', component: NewAdmin, canActivate: [authGuard, adminGuard], data: { expectedRoles: ['admin', 'user'] } },
  { path: 'dashboard/cvs/list', component: ListAdmin, canActivate: [authGuard, adminGuard], data: { expectedRoles: ['admin'] } },

  // Wildcard al final
  { path: '**', redirectTo: 'login' },
];
