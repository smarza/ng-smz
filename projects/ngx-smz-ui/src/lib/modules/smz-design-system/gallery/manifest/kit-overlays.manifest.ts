import { SmzGalleryManifestEntry } from './gallery-manifest.models';

export const KIT_OVERLAYS_MANIFEST: SmzGalleryManifestEntry[] = [
  { id: 'select', label: 'Select', group: 'kit', scenes: ['open', 'open-filter', 'open-active', 'open-empty', 'clear-hover', 'invalid'] },
  { id: 'multi-select', label: 'Multi Select', group: 'kit', scenes: ['open', 'open-filter', 'open-empty', 'clear-hover', 'invalid'] },
  { id: 'auto-complete', label: 'Auto Complete', group: 'kit', scenes: ['open', 'open-empty'] },
  { id: 'tree-select', label: 'Tree Select', group: 'kit', scenes: ['open', 'open-filter', 'clear-hover', 'invalid'] },
  { id: 'date-picker', label: 'Date Picker', group: 'kit', scenes: ['open', 'open-range', 'open-time', 'open-hover', 'open-month'] },
  { id: 'listbox', label: 'Listbox', group: 'kit' },
  { id: 'pick-list', label: 'Pick List', group: 'kit' },
  { id: 'order-list', label: 'Order List', group: 'kit', scenes: ['selection', 'disabled', 'no-controls'] },
  { id: 'menu', label: 'Menu', group: 'kit', scenes: ['popup'] },
  { id: 'popover', label: 'Popover', group: 'kit', scenes: ['open'] },
  {
    id: 'tooltip',
    label: 'Tooltip',
    group: 'kit',
    scenes: ['dark', 'light', 'dark-rich', 'light-rich', 'no-arrow', 'primary', 'secondary', 'success', 'warning', 'danger', 'primary-rich'],
  },
  { id: 'dialog', label: 'Dialog', group: 'kit', scenes: ['open', 'maximized', 'confirm', 'open-hover', 'close-outlined'] },
  { id: 'drawer', label: 'Drawer', group: 'kit', scenes: ['right', 'left', 'right-hover', 'top'] },
];
