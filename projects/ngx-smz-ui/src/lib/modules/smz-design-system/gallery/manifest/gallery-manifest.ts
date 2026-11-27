import { SmzGalleryManifestEntry } from './gallery-manifest.models';
import { KIT_BASE_MANIFEST } from './kit-base.manifest';
import { KIT_FORMS_MANIFEST } from './kit-forms.manifest';
import { KIT_OVERLAYS_MANIFEST } from './kit-overlays.manifest';
import { KIT_DATA_MANIFEST } from './kit-data.manifest';
import { KIT_FEEDBACK_MANIFEST } from './kit-feedback.manifest';
import { CORE_A_MANIFEST } from './core-a.manifest';
import { CORE_B_MANIFEST } from './core-b.manifest';
import { CORE_C_MANIFEST } from './core-c.manifest';

/** Todas as entradas da galeria distribuídas com @ngx-smz/core (kit e core). A casca do layout registra as suas. */
export const SMZ_GALLERY_MANIFEST: SmzGalleryManifestEntry[] = [
  ...KIT_BASE_MANIFEST,
  ...KIT_FORMS_MANIFEST,
  ...KIT_OVERLAYS_MANIFEST,
  ...KIT_DATA_MANIFEST,
  ...KIT_FEEDBACK_MANIFEST,
  ...CORE_A_MANIFEST,
  ...CORE_B_MANIFEST,
  ...CORE_C_MANIFEST,
];
