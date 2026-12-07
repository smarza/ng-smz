import type { SmzGalleryManifestEntry } from '@ngx-smz/core';

/** Manifesto das entradas de `@ngx-smz/layout` na galeria do Design System: dado puro (o import acima é só de tipo). */
export const LAYOUT_GALLERY_MANIFEST: SmzGalleryManifestEntry[] = [
  { id: 'layout-shell', label: 'Layout: shell', group: 'layout', scenes: ['static-inactive', 'overlay', 'overlay-active', 'no-sidebar', 'menu-horizontal', 'menu-slim', 'sidebar-width','content', 'content-body', 'content-root', 'preloader',
    'loader', 'loader-square', 'route-full', 'route-topbar-only', 'route-menu-only', 'assistance', 'pending-navigation', 'loader-sources', 'loader-overlay', 'dark-initial', 'content-max-width'] },
  { id: 'layout-topbar', label: 'Layout: topbar', group: 'layout', scenes: ['slots', 'profile', 'notifications', 'page-title', 'profile-caret'] },
  { id: 'layout-menu', label: 'Layout: menu lateral', group: 'layout', scenes: ['horizontal', 'horizontal-open', 'slim', 'slim-hover', 'widths', 'menu-from-api', 'horizontal-string-links',
    'horizontal-overflow', 'horizontal-open-root', 'horizontal-active-indicator', 'horizontal-active-indicator-open'] },
  { id: 'layout-footer', label: 'Layout: rodapé', group: 'layout', scenes: ['texts-and-images', 'slot', 'background-padding'] },
  { id: 'layout-configurator', label: 'Layout: configurador', group: 'layout' },
  { id: 'layout-errors', label: 'Layout: páginas de erro', group: 'layout', scenes: ['error-buttons', 'access', 'notfound', 'notfound-links'] },
];
