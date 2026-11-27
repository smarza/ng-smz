import type { SmzGalleryManifestEntry } from '@ngx-smz/core';

/** Manifesto das entradas de `@ngx-smz/layout` na galeria do Design System: dado puro (o import acima é só de tipo). */
export const LAYOUT_GALLERY_MANIFEST: SmzGalleryManifestEntry[] = [
  { id: 'layout-shell', label: 'Layout: shell', group: 'layout', scenes: ['static-inactive', 'overlay', 'overlay-active', 'no-sidebar', 'content', 'preloader'] },
  { id: 'layout-topbar', label: 'Layout: topbar', group: 'layout' },
  { id: 'layout-menu', label: 'Layout: menu lateral', group: 'layout' },
  { id: 'layout-footer', label: 'Layout: rodapé', group: 'layout' },
  { id: 'layout-errors', label: 'Layout: páginas de erro', group: 'layout', scenes: ['error-buttons', 'access', 'notfound', 'notfound-links'] },
];
