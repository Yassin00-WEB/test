import { Routes } from '@angular/router';
import { AjouterVoitureComponent } from './components/ajouter-voiture/ajouter-voiture.component';
import { ListeVoituresComponent } from './components/liste-voitures/liste-voitures.component';

export const routes: Routes = [
  { path: '', redirectTo: '/ajouter', pathMatch: 'full' },
  { path: 'ajouter', component: AjouterVoitureComponent },
  { path: 'liste', component: ListeVoituresComponent }
];
