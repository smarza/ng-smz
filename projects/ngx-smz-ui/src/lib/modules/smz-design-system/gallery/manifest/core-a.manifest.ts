import { SmzGalleryManifestEntry } from './gallery-manifest.models';

export const CORE_A_MANIFEST: SmzGalleryManifestEntry[] = [
  { id: 'smz-tables', label: 'Tables', group: 'core', scenes: ['row-menu', 'row-menu-small', 'column-filter', 'states'] },
  { id: 'smz-dialogs', label: 'Dialogs', group: 'core', scenes: ['message', 'confirmation', 'critical-confirmation', 'form', 'css-padding-hover', 'cancel-theme', 'header-token', 'root-font-14'] },
  { id: 'smz-forms', label: 'Forms', group: 'core', scenes: ['extras', 'checkbox-label', 'text-button'] },
  { id: 'smz-messages', label: 'Messages', group: 'core' },
  { id: 'smz-trees', label: 'Trees', group: 'core', scenes: ['row-menu', 'fill-height', 'header-solid'] },
  { id: 'smz-tree-with-details', label: 'Tree With Details', group: 'core' },
];
