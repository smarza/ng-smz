import { SmzGalleryLoader } from './gallery-loader';

export const CORE_A_LOADERS: Record<string, SmzGalleryLoader> = {
  'smz-tables': () => import('../entries/core/smz-tables.entry').then((m) => m.SmzTablesGalleryEntryComponent),
  'smz-dialogs': () => import('../entries/core/smz-dialogs.entry').then((m) => m.SmzDialogsGalleryEntryComponent),
  'smz-forms': () => import('../entries/core/smz-forms.entry').then((m) => m.SmzFormsGalleryEntryComponent),
  'smz-messages': () => import('../entries/core/smz-messages.entry').then((m) => m.SmzMessagesGalleryEntryComponent),
  'smz-trees': () => import('../entries/core/smz-trees.entry').then((m) => m.SmzTreesGalleryEntryComponent),
  'smz-tree-with-details': () => import('../entries/core/smz-tree-with-details.entry').then((m) => m.SmzTreeWithDetailsGalleryEntryComponent),
};
