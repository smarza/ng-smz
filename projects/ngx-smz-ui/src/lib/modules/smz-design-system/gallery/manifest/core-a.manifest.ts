import { SmzGalleryManifestEntry } from './gallery-manifest.models';

export const CORE_A_MANIFEST: SmzGalleryManifestEntry[] = [
  { id: 'smz-tables', label: 'Tables', group: 'core', scenes: ['row-menu', 'column-filter'] },
  { id: 'smz-dialogs', label: 'Dialogs', group: 'core', scenes: ['message', 'confirmation', 'critical-confirmation', 'form'] },
  { id: 'smz-forms', label: 'Forms', group: 'core' },
  { id: 'smz-messages', label: 'Messages', group: 'core' },
  { id: 'smz-trees', label: 'Trees', group: 'core', scenes: ['row-menu'] },
  { id: 'smz-tree-with-details', label: 'Tree With Details', group: 'core' },
];
