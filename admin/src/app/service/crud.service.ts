import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Admin } from '../Entite/Admin.Entite';
import { Observable } from 'rxjs';
import { Adherent } from '../Entite/Adherent.Entite';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Annonces } from '../Entite/Annonce.Entite';
import { Commentaire } from '../Entite/Commentaire.Entite';

@Injectable({
  providedIn: 'root'
})
export class CrudService {
  helper = new JwtHelperService()
  apiurl ="http://localhost:8081/api"//yrpot angular b spring boot
  loginUserUrl ="http://localhost:8081/api/Admin/login"

  constructor(private http:HttpClient){ }
  addadmin(admin:Admin){
    return this.http.post<any>(this.apiurl+"/Admin",admin)
  }
  getadmin():Observable<Admin[]>
  { 
    return this.http.get<Admin[]>(this.apiurl+"/Admin")

  }
  onDeleteAdmin(id:number){
    const url=`${this.apiurl+"/Admin"}/${id}`
    return this.http.delete(url)
    }
  addadherent(adherent:Adherent){
    return this.http.post<any>(this.apiurl+"/Adherent",adherent)
  }
  getadherent():Observable<Adherent[]>
  { 
    return this.http.get<Adherent[]>(this.apiurl+"/Adherent")

  }
  onDeleteAdherent(id:number){
    const url=`${this.apiurl+"/Adherent"}/${id}`
    return this.http.delete(url)
    }
  loginAdmin(admin:Admin){
    return this.http.post<any>(this.loginUserUrl, admin);
  }
  userDetails(){
    let token:any=localStorage.getItem('myToken'); //lire token
    let decodeToken= this.helper.decodeToken(token); //decoder token 
     return decodeToken.data; // retourner base associer a token 
   }
   
   isLoggedIn(){

    let token = localStorage.getItem("myToken");

    if (token) {
      return true ;
    } else {
      return false;
    }
  }
  updateAdmin(id:number,admin: Admin) {
    const url =` ${this.apiurl+"/Admin"}/${id}`
    return this.http.put<any>(url,admin);
  }
   findAdminById(id : number): Observable<Admin> {
    const url = `${this.apiurl + "/Admin"}/${id}`;
    return this.http.get<Admin>(url)
  }
  getannonce():Observable<Annonces[]>
  { 
    return this.http.get<Annonces[]>(this.apiurl+"/Annonce")

  }
  getcommentaire():Observable<Commentaire[]>
  { 
    return this.http.get<Commentaire[]>(this.apiurl+"/Commentaire")

  }

}