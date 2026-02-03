import {Routes} from '@angular/router';
import {LoginComponent} from './layouts/login-component/login-component';
import {HomeComponent} from './layouts/home-component/home-component';
import {Tests} from './components/tests/tests';
import {NotFound404} from './pages/not-found404/not-found404';
import {AboutComponent} from './pages/about/about';
import {authGuard} from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'home',
    component: HomeComponent,
    canActivate: [authGuard],
    children: [
      { path: '', component: AboutComponent },
      { path: 'about', component: AboutComponent },
      { path: 'tests', component: Tests }
    ]
  },
  { path: '404', component: NotFound404 },
  { path: '**', redirectTo: '404' }
];
