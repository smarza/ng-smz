import { SmzGalleryManifestEntry } from './gallery-manifest.models';

export const KIT_FEEDBACK_MANIFEST: SmzGalleryManifestEntry[] = [
  { id: 'badge', label: 'Badge', group: 'kit' },
  { id: 'tag', label: 'Tag', group: 'kit' },
  { id: 'message', label: 'Message', group: 'kit' },
  { id: 'divider', label: 'Divider', group: 'kit' },
  { id: 'icon', label: 'Icon', group: 'kit' },
  { id: 'progress-bar', label: 'Progress Bar', group: 'kit' },
  { id: 'progress-spinner', label: 'Progress Spinner', group: 'kit' },
  { id: 'skeleton', label: 'Skeleton', group: 'kit' },
  { id: 'block-ui', label: 'Block UI', group: 'kit' },
  { id: 'toast', label: 'Toast', group: 'kit', scenes: ['severities', 'content', 'action', 'loading', 'grouped', 'positions', 'action-hover'] },
];
