import { Component } from '@angular/core';
import { Annonces } from '../Entite/Annonce.Entite';
import Swal from 'sweetalert2';
import { CrudService } from '../service/crud.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-listeannonces',
  templateUrl: './listeannonces.component.html',
  styleUrls: ['./listeannonces.component.css']
})
export class ListeannoncesComponent {
listeAnnonces: Annonces[] = [];
  
    constructor(private service: CrudService, private router: Router) {}
  
    ngOnInit(): void {
      this.chargerAnnonces();
    }
  
    chargerAnnonces() {
      this.service.getannonce().subscribe({
        next: (annonce) => {
          this.listeAnnonces = annonce;
        },
        error: (err) => {
          console.error('Erreur lors du chargement des annonces:', err);
          Swal.fire({
            icon: 'error',
            title: 'Erreur',
            text: 'Impossible de charger la liste des annonces'
          });
        }
      });
    }
  }