import { Component } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { CrudService } from '../service/crud.service';
import { Adherent } from '../Entite/Adherent.Entite';

@Component({
  selector: 'app-listadherent',
  templateUrl: './listadherent.component.html',
  styleUrls: ['./listadherent.component.css']
})
export class ListadherentComponent {
    listeAdherent: Adherent[] = [];
  
    constructor(private service: CrudService, private router: Router) {}
  
    ngOnInit(): void {
      this.chargerAdherents();
    }
  
    chargerAdherents() {
      this.service.getadherent().subscribe({
        next: (adherents) => {
          this.listeAdherent = adherents;
        },
        error: (err) => {
          console.error('Erreur lors du chargement des adherents:', err);
          Swal.fire({
            icon: 'error',
            title: 'Erreur',
            text: 'Impossible de charger la liste des adherents'
          });
        }
      });
    }
  
    DeleteAdherent(adherent: Adherent) {
      Swal.fire({
        title: 'Êtes-vous sûr ?',
        text: `Voulez-vous vraiment supprimer l'adherent "${adherent.nom} ${adherent.prenom}" ?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Oui, supprimer',
        cancelButtonText: 'Annuler'
      }).then((result) => {
        if (result.isConfirmed) {
          this.service.onDeleteAdherent(adherent.id).subscribe({
            next: () => {
              this.listeAdherent = this.listeAdherent.filter(a => a.id !== adherent.id);
              Swal.fire({
                icon: 'success',
                title: 'Supprimé !',
                text: 'L\'adherent a été supprimé avec succès.',
                timer: 2000,
                showConfirmButton: false
              });
            },
            error: (err) => {
              console.error('Erreur lors de la suppression:', err);
              Swal.fire({
                icon: 'error',
                title: 'Erreur',
                text: 'Une erreur est survenue lors de la suppression de l\'adherent.'
              });
            }
          });
        }
      });
    }
  
  }