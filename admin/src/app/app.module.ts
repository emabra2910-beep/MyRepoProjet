import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AjouteradminComponent } from './ajouteradmin/ajouteradmin.component';
import { ListAdminComponent } from './list-admin/list-admin.component';
import { LoginComponent } from './login/login.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { MenuComponent } from './menu/menu.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ListadherentComponent } from './listadherent/listadherent.component';
import { HomeComponent } from './home/home.component';
import { ModifieradminComponent } from './modifieradmin/modifieradmin.component';
import { ListecommentairesComponent } from './listecommentaires/listecommentaires.component';
import { ListeannoncesComponent } from './listeannonces/listeannonces.component';

@NgModule({
  declarations: [
    AppComponent,
    AjouteradminComponent,
    ListAdminComponent,
    LoginComponent,
    HeaderComponent,
    FooterComponent,
    MenuComponent,
    ListadherentComponent,
    HomeComponent,
    ModifieradminComponent,
    ListecommentairesComponent,
    ListeannoncesComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
