import { SmzGalleryLoader } from './gallery-loader';

export const KIT_BASE_LOADERS: Record<string, SmzGalleryLoader> = {
  button: () => import('../entries/kit/button.entry').then((m) => m.ButtonGalleryEntryComponent),
};
