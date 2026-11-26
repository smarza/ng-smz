import { SmzGalleryEntry } from './gallery.models';
import { SMZ_GALLERY_MANIFEST } from './manifest/gallery-manifest';
import { SmzGalleryLoader } from './registry/gallery-loader';
import { KIT_BASE_LOADERS } from './registry/kit-base.loaders';
import { KIT_FORMS_LOADERS } from './registry/kit-forms.loaders';
import { KIT_OVERLAYS_LOADERS } from './registry/kit-overlays.loaders';
import { KIT_DATA_LOADERS } from './registry/kit-data.loaders';
import { KIT_FEEDBACK_LOADERS } from './registry/kit-feedback.loaders';
import { CORE_A_LOADERS } from './registry/core-a.loaders';
import { CORE_B_LOADERS } from './registry/core-b.loaders';
import { CORE_C_LOADERS } from './registry/core-c.loaders';

/** Carregamento tardio de cada entrada do manifesto, por id. */
const LOADERS: Record<string, SmzGalleryLoader> = {
  ...KIT_BASE_LOADERS,
  ...KIT_FORMS_LOADERS,
  ...KIT_OVERLAYS_LOADERS,
  ...KIT_DATA_LOADERS,
  ...KIT_FEEDBACK_LOADERS,
  ...CORE_A_LOADERS,
  ...CORE_B_LOADERS,
  ...CORE_C_LOADERS,
};

/** Entradas distribuídas com @ngx-smz/core: manifesto + componente. Entrada sem componente é erro de montagem da galeria. */
export const SMZ_CORE_GALLERY_ENTRIES: SmzGalleryEntry[] = SMZ_GALLERY_MANIFEST.map((item) => {
  const load = LOADERS[item.id];
  if (load == null) throw new Error(`Design System gallery: entry "${item.id}" has no component.`);

  return { ...item, load };
});
