import { Injectable } from '@angular/core';
import { Adherent } from '../Entite/Adherent.Entite';
import { HttpClient } from '@angular/common/http';
import { Contact } from '../Entite/Contact.Entites';
import { Observable } from 'rxjs';
import { Annonce } from '../Entite/Annonce.Entite';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Commentaire } from '../Entite/Commentaire.Entite';

@Injectable({
  providedIn: 'root'
})
export class CrudService {
  helper=new JwtHelperService()
  apiurl ="http://localhost:8081/api"//yrpot angular b spring boot
  loginUserUrl ="http://localhost:8081/api/Adherent/login"

  constructor(private http:HttpClient){ }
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
  addcontact(contact:Contact){
    return this.http.post<any>(this.apiurl+"/Contact",contact)
  }
  getcontact():Observable<Contact[]>
  { 
    return this.http.get<Contact[]>(this.apiurl+"/Contact")

  }
  onDeleteContact(id:number){
    const url=`${this.apiurl+"/Contact"}/${id}`
    return this.http.delete(url)
    }
  loginAdherent(adherent:Adherent){
    return this.http.post<any>(this.loginUserUrl, adherent);
  }
  addannonce(annonce:Annonce , adherentId:number): Observable<Annonce>{
    return this.http.post<any>(`${this.apiurl}/Annonce/adherent/${adherentId}`,annonce );
  }
  getannonce():Observable<Annonce[]>
  { 
    return this.http.get<Annonce[]>(this.apiurl+"/Annonce")

  }
  findAnnonceById(id : number): Observable<Annonce> {
    const url = `${this.apiurl + "/Annonce"}/${id}`;
    return this.http.get<Annonce>(url)
  }
  userDetails(){
    let token:any=localStorage.getItem('myTokenAdherent'); //lire token
    let decodeToken= this.helper.decodeToken(token); //decoder token 
     return decodeToken.data; // retourner base associer a token 
   }
   
   isLoggedIn(){

  let token = localStorage.getItem("myTokenAdherent");

  if (token) {
    return true ;
  } else {
    return false;
    }
  }
  getAnnonceByIdApi(id:number): Observable<Annonce[]>{
  return this.http.get<Annonce[]>(this.apiurl + "/Annonce/get-id/"+id);
}
addCommentaire(adherentId:number,annonceId:number,commentaire:Commentaire){
  return this.http.post<Commentaire>(`${this.apiurl}/Commentaire/adherent/${adherentId}/annonce/${annonceId}`,commentaire)
}

getTop3Commentaire(id :any){
  return this.http.get<any>(
    this.apiurl + "/Commentaire/get-top-3-by-annonce/"+id) ;
}

}
