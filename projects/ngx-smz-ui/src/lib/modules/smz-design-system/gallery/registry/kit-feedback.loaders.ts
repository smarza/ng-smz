import { SmzGalleryLoader } from './gallery-loader';

export const KIT_FEEDBACK_LOADERS: Record<string, SmzGalleryLoader> = {
  badge: () => import('../entries/kit/badge.entry').then((m) => m.BadgeGalleryEntryComponent),
  tag: () => import('../entries/kit/tag.entry').then((m) => m.TagGalleryEntryComponent),
  message: () => import('../entries/kit/message.entry').then((m) => m.MessageGalleryEntryComponent),
  divider: () => import('../entries/kit/divider.entry').then((m) => m.DividerGalleryEntryComponent),
  icon: () => import('../entries/kit/icon.entry').then((m) => m.IconGalleryEntryComponent),
  'progress-bar': () => import('../entries/kit/progress-bar.entry').then((m) => m.ProgressBarGalleryEntryComponent),
  'progress-spinner': () => import('../entries/kit/progress-spinner.entry').then((m) => m.ProgressSpinnerGalleryEntryComponent),
  skeleton: () => import('../entries/kit/skeleton.entry').then((m) => m.SkeletonGalleryEntryComponent),
  'block-ui': () => import('../entries/kit/block-ui.entry').then((m) => m.BlockUiGalleryEntryComponent),
  toast: () => import('../entries/kit/toast.entry').then((m) => m.ToastGalleryEntryComponent),
};
