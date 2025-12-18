import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { AjouterVoitureComponent } from './components/ajouter-voiture/ajouter-voiture.component';
import { ListeVoituresComponent } from './components/liste-voitures/liste-voitures.component';

@NgModule({
  declarations: [
    AppComponent,
    AjouterVoitureComponent,
    ListeVoituresComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    HttpClientModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

