import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AjouteradminComponent } from './ajouteradmin/ajouteradmin.component';
import { ListAdminComponent } from './list-admin/list-admin.component';
import { LoginComponent } from './login/login.component';
import { ListadherentComponent } from './listadherent/listadherent.component';
import { HomeComponent } from './home/home.component';
import { AuthGuard } from './service/Auth.service';
import { ModifieradminComponent } from './modifieradmin/modifieradmin.component';
import { ListeannoncesComponent } from './listeannonces/listeannonces.component';
import { ListecommentairesComponent } from './listecommentaires/listecommentaires.component';

const routes: Routes = [
  {path:'ajouteradmin',component:AjouteradminComponent,canActivate:[AuthGuard]} , 
  {path:'listadmin',component:ListAdminComponent ,canActivate:[AuthGuard]},
  {path:'',component:LoginComponent},
  {path:'listadherent',component:ListadherentComponent ,canActivate:[AuthGuard]},
  {path:'modifieradmin/:id',component:ModifieradminComponent,canActivate:[AuthGuard]},
  {path:'home',component:HomeComponent,canActivate:[AuthGuard]},
  {path:'listeannonces',component:ListeannoncesComponent,canActivate:[AuthGuard]},
  {path:'listecommentaires',component:ListecommentairesComponent,canActivate:[AuthGuard]}

  
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
