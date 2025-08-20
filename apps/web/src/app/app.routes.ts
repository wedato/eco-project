import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/dashboard/dashboard.component')
      .then(m => m.DashboardComponent)
  },
  {
    path: 'jobs',
    loadComponent: () => import('./pages/jobs/jobs.component')
      .then(m => m.JobsComponent)
  },
  {
    path: 'settings',
    loadComponent: () => import('./pages/settings/settings.component')
      .then(m => m.SettingsComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
