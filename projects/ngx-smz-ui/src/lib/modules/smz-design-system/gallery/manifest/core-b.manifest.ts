import { SmzGalleryManifestEntry } from './gallery-manifest.models';

export const CORE_B_MANIFEST: SmzGalleryManifestEntry[] = [
  { id: 'smz-cards', label: 'Cards', group: 'core' },
  { id: 'smz-faqs', label: 'FAQs', group: 'core', scenes: ['open', 'item-open', 'empty'] },
  { id: 'smz-notifications', label: 'Notifications', group: 'core', scenes: ['open', 'empty', 'list', 'list-actions'] },
  { id: 'smz-documents', label: 'Documents', group: 'core', scenes: ['component'] },
  { id: 'smz-comments', label: 'Comments', group: 'core' },
  { id: 'smz-timeline', label: 'Timeline (core)', group: 'core' },
  { id: 'smz-info-date', label: 'Info Date', group: 'core', scenes: ['now'] },
  { id: 'smz-side-content', label: 'Side Content', group: 'core', scenes: ['right', 'left', 'full-screen', 'plain'] },
];
