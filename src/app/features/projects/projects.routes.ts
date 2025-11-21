import { Routes } from '@angular/router';

export const PROJECTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/project-list/project-list')
        .then(m => m.ProjectListComponent)
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./pages/project-form/project-form')
        .then(m => m.ProjectFormComponent)
  },
  {
    path: 'edit/:id',
    loadComponent: () =>
      import('./pages/project-form/project-form')
        .then(m => m.ProjectFormComponent)
  }
];
