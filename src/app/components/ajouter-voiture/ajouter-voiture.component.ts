import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { LogService } from '../../log.service';
import { VoitureService, Voiture } from '../../voiture.service';

@Component({
  selector: 'app-ajouter-voiture',
  templateUrl: './ajouter-voiture.component.html',
  styleUrls: ['./ajouter-voiture.component.scss']
})
export class AjouterVoitureComponent implements OnInit {
  carForm!: FormGroup;
  submitted = false;

  constructor(private logService: LogService, private voitureService: VoitureService) {}

  ngOnInit() {
    this.initializeForm();
  }

  initializeForm(voiture?: Voiture) {
    this.carForm = new FormGroup({
      marque: new FormControl(voiture?.marque || '', [
        Validators.required,
        Validators.minLength(2),
        Validators.pattern(/^[a-zA-ZÀ-ÿ\s]+$/)
      ]),
      modele: new FormControl(voiture?.modele || '', [
        Validators.required,
        Validators.minLength(2),
        Validators.pattern(/^[a-zA-Z0-9À-ÿ\s\-]+$/)
      ]),
      dateFabrication: new FormControl(voiture?.dateFabrication || '', [
        Validators.required
      ]),
      contact: new FormGroup({
        email: new FormControl(voiture?.contact?.email || '', [
          Validators.required,
          Validators.email,
          Validators.minLength(4)
        ]),
        telephone: new FormControl(voiture?.contact?.telephone || '', [
          Validators.required,
          Validators.pattern(/^[0-9]{8,}$/)
        ])
      })
    });
  }

  onSubmit() {
    this.submitted = true;
    if (this.carForm.valid) {
      const voitureData: Voiture = this.carForm.value;
      voitureData.couleur = 'Non spécifiée';
      voitureData.annee = new Date().getFullYear();
      this.voitureService.addVoiture(voitureData).subscribe({
        next: (newVoiture) => {
          this.resetForm();
          this.logService.log('Voiture ajoutée avec succès');
          alert('Voiture ajoutée avec succès!');
        },
        error: (err) => {
          console.error('Erreur complète:', err);
          let errorMessage = 'Erreur inconnue';
          
          if (err.status === 0) {
            errorMessage = 'Le serveur backend n\'est pas accessible. Assurez-vous que le serveur est démarré sur le port 3001 (npm run server)';
          } else if (err.error?.error) {
            errorMessage = err.error.error;
          } else if (err.message) {
            errorMessage = err.message;
          }
          
          this.logService.warn('Erreur lors de l\'ajout: ' + errorMessage);
          alert('Erreur lors de l\'ajout de la voiture:\n' + errorMessage);
        }
      });
    } else {
      this.logService.warn('Formulaire invalide');
      alert('Veuillez corriger les erreurs dans le formulaire');
    }
  }

  resetForm() {
    this.submitted = false;
    this.initializeForm();
  }

  get marque() {
    return this.carForm.get('marque');
  }

  get modele() {
    return this.carForm.get('modele');
  }

  get dateFabrication() {
    return this.carForm.get('dateFabrication');
  }

  get contact() {
    return this.carForm.get('contact');
  }

  get email() {
    return this.carForm.get('contact')?.get('email');
  }

  get telephone() {
    return this.carForm.get('contact')?.get('telephone');
  }
}
