import { SmzGalleryManifestEntry } from './gallery-manifest.models';
import { KIT_BASE_MANIFEST } from './kit-base.manifest';

/** Todas as entradas da galeria distribuídas com @ngx-smz/core (kit e core). A casca do layout registra as suas. */
export const SMZ_GALLERY_MANIFEST: SmzGalleryManifestEntry[] = [
  ...KIT_BASE_MANIFEST,
];
