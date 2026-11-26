import { SmzGalleryEntry } from './gallery.models';
import { SMZ_GALLERY_MANIFEST } from './manifest/gallery-manifest';
import { SmzGalleryLoader } from './registry/gallery-loader';
import { KIT_BASE_LOADERS } from './registry/kit-base.loaders';

/** Carregamento tardio de cada entrada do manifesto, por id. */
const LOADERS: Record<string, SmzGalleryLoader> = {
  ...KIT_BASE_LOADERS,
};

/** Entradas distribuídas com @ngx-smz/core: manifesto + componente. Entrada sem componente é erro de montagem da galeria. */
export const SMZ_CORE_GALLERY_ENTRIES: SmzGalleryEntry[] = SMZ_GALLERY_MANIFEST.map((item) => {
  const load = LOADERS[item.id];
  if (load == null) throw new Error(`Design System gallery: entry "${item.id}" has no component.`);

  return { ...item, load };
});
