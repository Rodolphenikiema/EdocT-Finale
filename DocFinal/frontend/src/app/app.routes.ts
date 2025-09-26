import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';
import { Connexion } from './connexion/connexion';
import { Inscription } from './inscription/inscription';
import { Welcom } from './welcom/welcom';
import { Dashboard } from './dashboard/dashboard';
import { ApercuPatient } from './apercu-patient/apercu-patient';
import { DashboardMe } from './dashboard-me/dashboard-me';
import { InscriptionMed } from './inscription-med/inscription-med';
import { ChoixMed } from './choix-med/choix-med';
import { Discussion } from './discussion/discussion';
import { Notifications } from './notifications/notifications';
import { Messagerie } from './messagerie/messagerie';
import { Medecins } from './medecins/medecins';
import { Disponibilite } from './disponibilite/disponibilite';
import { Ordennance } from './ordennance/ordennance';
import { PaiementCarte } from './paiement-carte/paiement-carte';
import { PaiementMobile } from './paiement-mobile/paiement-mobile';
import { PrescriptionOrdennance } from './prescription-ordennance/prescription-ordennance';
import { ProfilMedecin } from './profil-medecin/profil-medecin';
import { Signin } from './signin/signin';
import { Signup } from './signup/signup';
import { SignupMedecin } from './signup-medecin/signup-medecin';
import { VideoCall } from './video-call/video-call';


export const routes: Routes = [
  { path: '', component: Accueil},   // page d'accueil
  { path: 'connexion', component: Connexion }, // autre page
  { path: 'inscription', component: Inscription}, // autre page
  { path: 'welcom', component: Welcom}, // autre page
  { path: 'dashboard', component: Dashboard}, // autre page
  { path: 'Apercupatient', component: ApercuPatient}, // autre page
  { path: 'dashboardme', component: DashboardMe}, // 
  { path: 'InscriptionMed', component: InscriptionMed}, // 
  { path: 'choixMedecins', component: ChoixMed}, // 
  { path: 'Discussion', component: Discussion}, // 
  { path: 'Notifications', component: Notifications}, // 
  { path: 'messagerie', component: Messagerie}, // 
  { path: 'medecins', component: Medecins}, // 
  { path: 'Disponibilite', component: Disponibilite}, // 
  { path: 'Ordennance', component: Ordennance}, //
  { path: 'Paiement-Carte', component: PaiementCarte}, //
  { path: 'Paiement-Mobile', component: PaiementMobile}, //
  { path: 'Prescription-Ordennance', component: PrescriptionOrdennance}, //
  { path: 'Profil-medecin', component: ProfilMedecin}, //
  { path: 'Signin', component: Signin}, //
  { path: 'Signup', component: Signup}, //
  { path: 'Signup-medecin', component: SignupMedecin}, //
  { path: 'Video-call', component: VideoCall}, //


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
