import { Type } from '@angular/core';
import { SmzGalleryEntry } from '@ngx-smz/core';
import { LAYOUT_GALLERY_MANIFEST } from './layout.manifest';

export const LAYOUT_GALLERY_LOADERS: Record<string, () => Promise<Type<unknown>>> = {
  'layout-shell': () => import('./entries/layout-shell.entry').then((m) => m.LayoutShellGalleryEntryComponent),
  'layout-topbar': () => import('./entries/layout-topbar.entry').then((m) => m.LayoutTopbarGalleryEntryComponent),
  'layout-menu': () => import('./entries/layout-menu.entry').then((m) => m.LayoutMenuGalleryEntryComponent),
  'layout-footer': () => import('./entries/layout-footer.entry').then((m) => m.LayoutFooterGalleryEntryComponent),
  'layout-configurator': () => import('./entries/layout-configurator.entry').then((m) => m.LayoutConfiguratorGalleryEntryComponent),
  'layout-errors': () => import('./entries/layout-errors.entry').then((m) => m.LayoutErrorsGalleryEntryComponent),
};

/**
 * Entradas de `@ngx-smz/layout` para a galeria do Design System. Registro no app:
 * `{ provide: SMZ_GALLERY_ENTRIES, multi: true, useValue: SMZ_LAYOUT_GALLERY_ENTRIES }`.
 */
export const SMZ_LAYOUT_GALLERY_ENTRIES: SmzGalleryEntry[] = LAYOUT_GALLERY_MANIFEST.map((entry) => ({
  ...entry,
  load: LAYOUT_GALLERY_LOADERS[entry.id],
}));
