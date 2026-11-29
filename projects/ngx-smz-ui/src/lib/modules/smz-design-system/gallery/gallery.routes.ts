import { Routes } from '@angular/router';

/**
 * Rotas da galeria de referência do Design System. Monte em qualquer caminho do app:
 * `{ path: 'design-system/gallery', loadChildren: () => import('@ngx-smz/core').then((m) => m.SMZ_DESIGN_SYSTEM_GALLERY_ROUTES) }`.
 */
export const SMZ_DESIGN_SYSTEM_GALLERY_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./gallery-index.component').then((m) => m.SmzGalleryIndexComponent) },
  { path: ':id', loadComponent: () => import('./gallery-entry-host.component').then((m) => m.SmzGalleryEntryHostComponent) },
];
