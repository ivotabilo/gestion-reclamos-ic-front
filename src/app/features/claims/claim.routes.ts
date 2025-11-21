import { Routes } from '@angular/router';
import { ClaimListComponent } from './pages/claim-list/claim-list';
import { ClaimFormComponent } from './pages/claim-form/claim-form';
import { ClaimDetailComponent } from './pages/claim-detail/claim-detail';


export const CLAIM_ROUTES: Routes = [
  { path: '', component: ClaimListComponent },
  { path: 'new', component: ClaimFormComponent },
  { path: 'edit/:id', component: ClaimFormComponent },
  { path: ':id', component: ClaimDetailComponent }
];
