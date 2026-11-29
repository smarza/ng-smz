import { SmzGalleryLoader } from './gallery-loader';

export const CORE_C_LOADERS: Record<string, SmzGalleryLoader> = {
  login: () => import('../entries/core/login.entry').then((m) => m.LoginGalleryEntryComponent),
  'smz-charts': () => import('../entries/core/smz-charts.entry').then((m) => m.SmzChartsGalleryEntryComponent),
  'smz-gauge': () => import('../entries/core/smz-gauge.entry').then((m) => m.SmzGaugeGalleryEntryComponent),
  'easy-table': () => import('../entries/core/easy-table.entry').then((m) => m.EasyTableGalleryEntryComponent),
  'smz-menu': () => import('../entries/core/smz-menu.entry').then((m) => m.SmzMenuGalleryEntryComponent),
  'smz-submit': () => import('../entries/core/smz-submit.entry').then((m) => m.SmzSubmitGalleryEntryComponent),
  'smz-svg': () => import('../entries/core/smz-svg.entry').then((m) => m.SmzSvgGalleryEntryComponent),
  'smz-drag-drop': () => import('../entries/core/smz-drag-drop.entry').then((m) => m.SmzDragDropGalleryEntryComponent),
  'smz-data-info': () => import('../entries/core/smz-data-info.entry').then((m) => m.SmzDataInfoGalleryEntryComponent),
  'smz-html-viewer': () => import('../entries/core/smz-html-viewer.entry').then((m) => m.SmzHtmlViewerGalleryEntryComponent),
  'smz-export-dialog': () => import('../entries/core/smz-export-dialog.entry').then((m) => m.SmzExportDialogGalleryEntryComponent),
  'smz-dock': () => import('../entries/core/smz-dock.entry').then((m) => m.SmzDockGalleryEntryComponent),
  'smz-ui-guides': () => import('../entries/core/smz-ui-guides.entry').then((m) => m.SmzUiGuidesGalleryEntryComponent),
  'smz-theme-editor': () => import('../entries/core/smz-theme-editor.entry').then((m) => m.SmzThemeEditorGalleryEntryComponent),
};
