import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Login } from '../Auth/Components/login/login';
import { Register } from '../Auth/Components/register/register';

// import { DashboardComponent } from './dashboard/dashboard.component';  // דף הבית שלך

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'register', component: Register  },
  // { path: 'dashboard', component: DashboardComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' }  // דף ברירת מחדל
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
