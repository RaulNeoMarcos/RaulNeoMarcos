import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ImovelListComponent } from './features/imoveis/components/imovel-list/imovel-list.component';
import { ImovelDetailComponent } from './features/imoveis/components/imovel-detail/imovel-detail.component';
import { LoginComponent } from './features/auth/components/login/login.component';
import { RegisterComponent } from './features/auth/components/register/register.component';

const routes: Routes = [
  { path: '', redirectTo: '/imoveis', pathMatch: 'full' },
  { path: 'imoveis', component: ImovelListComponent },
  { path: 'imovel/:id', component: ImovelDetailComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }