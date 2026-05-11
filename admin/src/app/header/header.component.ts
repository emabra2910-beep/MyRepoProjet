import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  userDetails:any;
constructor(private service: CrudService,private router:Router) { 
   this.userDetails = this.service.userDetails();
  }
  ngOnInit(): void {
console.log(this.userDetails); }  
  logout() {
    // Supprimer le token et autres données de session
    localStorage.clear();
    sessionStorage.clear();
    
    // Rediriger vers la page de login
    this.router.navigate(['/']).then(() => {
      // Recharger la page pour réinitialiser l'état de l'application
      window.location.reload();
      
      // Afficher un message de confirmation
      setTimeout(() => {
        alert('Vous avez été déconnecté avec succès');
      }, 100);
    });
  }


}
