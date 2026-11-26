import { SmzGalleryLoader } from './gallery-loader';

export const CORE_B_LOADERS: Record<string, SmzGalleryLoader> = {
  'smz-cards': () => import('../entries/core/smz-cards.entry').then((m) => m.SmzCardsGalleryEntryComponent),
  'smz-faqs': () => import('../entries/core/smz-faqs.entry').then((m) => m.SmzFaqsGalleryEntryComponent),
  'smz-notifications': () => import('../entries/core/smz-notifications.entry').then((m) => m.SmzNotificationsGalleryEntryComponent),
  'smz-documents': () => import('../entries/core/smz-documents.entry').then((m) => m.SmzDocumentsGalleryEntryComponent),
  'smz-comments': () => import('../entries/core/smz-comments.entry').then((m) => m.SmzCommentsGalleryEntryComponent),
  'smz-timeline': () => import('../entries/core/smz-timeline.entry').then((m) => m.SmzTimelineGalleryEntryComponent),
  'smz-info-date': () => import('../entries/core/smz-info-date.entry').then((m) => m.SmzInfoDateGalleryEntryComponent),
  'smz-side-content': () => import('../entries/core/smz-side-content.entry').then((m) => m.SmzSideContentGalleryEntryComponent),
};
