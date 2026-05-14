import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'inicio',
    loadComponent: () => import('./paginas/inicio/inicio.page').then( m => m.InicioPage)
  },
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full',
  },

  {
    path: 'crear-publicacion',
    loadComponent: () => import('./paginas/crear-publicacion/crear-publicacion.page').then( m => m.CrearPublicacionPage)
  },
];
