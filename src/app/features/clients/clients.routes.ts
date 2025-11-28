import { Routes } from '@angular/router';
import { ClientList } from './pages/client-list/client-list';
import { ClientFormComponent } from './pages/client-form/client-form';
import { ClientDetailComponent } from './pages/client-detail/client-detail';

export const CLIENTS_ROUTES: Routes = [
  {path: '', component: ClientList},
  {path: 'new', component: ClientFormComponent},
  {path: 'edit/:id', component: ClientFormComponent},
  {path: ':id', component: ClientDetailComponent},
];

