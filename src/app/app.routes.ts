import { Routes } from '@angular/router';
import { PROJECTS_ROUTES } from './features/projects/projects.routes';
import { CLAIM_ROUTES } from './features/claims/claim.routes';
import { CLIENTS_ROUTES } from './features/clients/clients.routes';


export const routes: Routes = [
  { path: '', redirectTo: 'claims', pathMatch: 'full' },
  
  
  {
    path: 'claims',
    children: CLAIM_ROUTES
  },  
  {
    path: 'projects',
    children: PROJECTS_ROUTES
  },
  {path: 'clients',
    children: CLIENTS_ROUTES}
];
