import { SmzGalleryLoader } from './gallery-loader';

export const KIT_OVERLAYS_LOADERS: Record<string, SmzGalleryLoader> = {
  select: () => import('../entries/kit/select.entry').then((m) => m.SelectGalleryEntryComponent),
  'multi-select': () => import('../entries/kit/multi-select.entry').then((m) => m.MultiSelectGalleryEntryComponent),
  'auto-complete': () => import('../entries/kit/auto-complete.entry').then((m) => m.AutoCompleteGalleryEntryComponent),
  'tree-select': () => import('../entries/kit/tree-select.entry').then((m) => m.TreeSelectGalleryEntryComponent),
  'date-picker': () => import('../entries/kit/date-picker.entry').then((m) => m.DatePickerGalleryEntryComponent),
  listbox: () => import('../entries/kit/listbox.entry').then((m) => m.ListboxGalleryEntryComponent),
  'pick-list': () => import('../entries/kit/pick-list.entry').then((m) => m.PickListGalleryEntryComponent),
  'order-list': () => import('../entries/kit/order-list.entry').then((m) => m.OrderListGalleryEntryComponent),
  menu: () => import('../entries/kit/menu.entry').then((m) => m.MenuGalleryEntryComponent),
  popover: () => import('../entries/kit/popover.entry').then((m) => m.PopoverGalleryEntryComponent),
  tooltip: () => import('../entries/kit/tooltip.entry').then((m) => m.TooltipGalleryEntryComponent),
  dialog: () => import('../entries/kit/dialog.entry').then((m) => m.DialogGalleryEntryComponent),
  drawer: () => import('../entries/kit/drawer.entry').then((m) => m.DrawerGalleryEntryComponent),
};
