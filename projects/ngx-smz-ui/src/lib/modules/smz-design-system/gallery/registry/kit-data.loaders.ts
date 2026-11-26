import { SmzGalleryLoader } from './gallery-loader';

export const KIT_DATA_LOADERS: Record<string, SmzGalleryLoader> = {
  accordion: () => import('../entries/kit/accordion.entry').then((m) => m.AccordionGalleryEntryComponent),
  card: () => import('../entries/kit/card.entry').then((m) => m.CardGalleryEntryComponent),
  'data-view': () => import('../entries/kit/data-view.entry').then((m) => m.DataViewGalleryEntryComponent),
  paginator: () => import('../entries/kit/paginator.entry').then((m) => m.PaginatorGalleryEntryComponent),
  panel: () => import('../entries/kit/panel.entry').then((m) => m.PanelGalleryEntryComponent),
  splitter: () => import('../entries/kit/splitter.entry').then((m) => m.SplitterGalleryEntryComponent),
  tabs: () => import('../entries/kit/tabs.entry').then((m) => m.TabsGalleryEntryComponent),
  timeline: () => import('../entries/kit/timeline.entry').then((m) => m.TimelineGalleryEntryComponent),
  toolbar: () => import('../entries/kit/toolbar.entry').then((m) => m.ToolbarGalleryEntryComponent),
  tree: () => import('../entries/kit/tree.entry').then((m) => m.TreeGalleryEntryComponent),
  'tree-table': () => import('../entries/kit/tree-table.entry').then((m) => m.TreeTableGalleryEntryComponent),
};
