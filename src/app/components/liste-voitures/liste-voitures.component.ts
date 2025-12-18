import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { LogService } from '../../log.service';
import { VoitureService, Voiture } from '../../voiture.service';

@Component({
  selector: 'app-liste-voitures',
  templateUrl: './liste-voitures.component.html',
  styleUrls: ['./liste-voitures.component.scss']
})
export class ListeVoituresComponent implements OnInit {
  voitures: Voiture[] = [];
  filteredVoitures: Voiture[] = [];
  selectedVoiture: Voiture | null = null;
  editingVoiture: Voiture | null = null;
  detailVoiture: Voiture | null = null;
  carForm!: FormGroup;

  constructor(private logService: LogService, private voitureService: VoitureService) {}

  ngOnInit() {
    this.loadVoitures();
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

  loadVoitures() {
    this.voitureService.getVoitures().subscribe({
      next: (data) => {
        this.voitures = data;
        this.filteredVoitures = data;
      },
      error: (err) => this.logService.warn('Erreur lors du chargement des voitures: ' + err)
    });
  }

  selectVoiture(voiture: Voiture) {
    this.selectedVoiture = voiture;
    this.editingVoiture = voiture;
    this.detailVoiture = null; // Masquer les détails quand on modifie
    this.initializeForm(voiture);
  }

  showDetail(voiture: Voiture) {
    this.detailVoiture = voiture;
    this.selectedVoiture = null; // Masquer le formulaire de modification
    this.editingVoiture = null;
    this.resetForm(); // Réinitialiser le formulaire
  }

  closeDetail() {
    this.detailVoiture = null;
  }

  deleteVoiture(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette voiture ?')) {
      this.voitureService.deleteVoiture(id).subscribe({
        next: () => {
          this.voitures = this.voitures.filter(v => v.id !== id);
          this.filteredVoitures = this.filteredVoitures.filter(v => v.id !== id);
          if (this.selectedVoiture?.id === id) {
            this.selectedVoiture = null;
            this.editingVoiture = null;
          }
          this.logService.log('Voiture supprimée');
          alert('Voiture supprimée avec succès!');
        },
        error: (err) => this.logService.warn('Erreur lors de la suppression: ' + err)
      });
    }
  }

  onSubmit() {
    this.carForm.markAllAsTouched();
    if (this.carForm.valid && this.selectedVoiture) {
      const voitureData: Voiture = this.carForm.value;
      voitureData.id = this.selectedVoiture.id;
      voitureData.couleur = this.selectedVoiture.couleur;
      voitureData.annee = this.selectedVoiture.annee;
      this.voitureService.updateVoiture(this.selectedVoiture.id!, voitureData).subscribe({
        next: (updatedVoiture) => {
          const index = this.voitures.findIndex(v => v.id === updatedVoiture.id);
          if (index !== -1) {
            this.voitures[index] = updatedVoiture;
            this.filteredVoitures = [...this.voitures];
          }
          this.resetForm();
          this.logService.log('Voiture mise à jour');
          alert('Voiture mise à jour avec succès!');
        },
        error: (err) => this.logService.warn('Erreur lors de la mise à jour: ' + err)
      });
    } else {
      this.logService.warn('Formulaire invalide');
    }
  }

  resetForm() {
    this.selectedVoiture = null;
    this.editingVoiture = null;
    this.initializeForm();
  }

  cancelEdit() {
    this.resetForm();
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