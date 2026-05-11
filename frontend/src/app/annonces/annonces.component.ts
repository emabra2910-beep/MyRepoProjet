import { Component } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { CrudService } from '../services/crud.service';
import { Annonce } from '../Entite/Annonce.Entite';
import { Annonces } from '../Entite/Annonces.Entite';

@Component({
  selector: 'app-annonces',
  templateUrl: './annonces.component.html',
  styleUrls: ['./annonces.component.css']
})
export class AnnoncesComponent {
  listeAnnonce:Annonces[] = [];

  constructor(private service: CrudService, private router: Router) {}

  ngOnInit(): void {
    this.chargerAnnonce();
  }

  chargerAnnonce() {
    this.service.getannonce().subscribe({
      next: (annonces) => {
        this.listeAnnonce = annonces;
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
