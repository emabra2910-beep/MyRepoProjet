import { Component } from '@angular/core';
import { CrudService } from '../service/crud.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { Commentaire } from '../Entite/Commentaire.Entite';

@Component({
  selector: 'app-listecommentaires',
  templateUrl: './listecommentaires.component.html',
  styleUrls: ['./listecommentaires.component.css']
})
export class ListecommentairesComponent {
  listeCommentaires: Commentaire[] = [];
  
    constructor(private service: CrudService, private router: Router) {}
  
    ngOnInit(): void {
      this.chargerCommentaires();
    }
  
    chargerCommentaires() {
      this.service.getcommentaire().subscribe({
        next: (commentaire) => {
          this.listeCommentaires = commentaire;
        },
        error: (err) => {
          console.error('Erreur lors du chargement des commentaires:', err);
          Swal.fire({
            icon: 'error',
            title: 'Erreur',
            text: 'Impossible de charger la liste des commentaires'
          });
        }
      });
    }
  }
