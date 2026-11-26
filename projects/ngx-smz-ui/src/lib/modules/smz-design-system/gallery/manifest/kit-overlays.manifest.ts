import { SmzGalleryManifestEntry } from './gallery-manifest.models';

export const KIT_OVERLAYS_MANIFEST: SmzGalleryManifestEntry[] = [
  { id: 'select', label: 'Select', group: 'kit', scenes: ['open', 'open-filter'] },
  { id: 'multi-select', label: 'Multi Select', group: 'kit', scenes: ['open', 'open-filter'] },
  { id: 'auto-complete', label: 'Auto Complete', group: 'kit', scenes: ['open'] },
  { id: 'tree-select', label: 'Tree Select', group: 'kit', scenes: ['open', 'open-filter'] },
  { id: 'date-picker', label: 'Date Picker', group: 'kit', scenes: ['open', 'open-range', 'open-time'] },
  { id: 'listbox', label: 'Listbox', group: 'kit' },
  { id: 'pick-list', label: 'Pick List', group: 'kit' },
  { id: 'menu', label: 'Menu', group: 'kit', scenes: ['popup'] },
  { id: 'popover', label: 'Popover', group: 'kit', scenes: ['open'] },
  {
    id: 'tooltip',
    label: 'Tooltip',
    group: 'kit',
    scenes: ['dark', 'light', 'dark-rich', 'light-rich', 'no-arrow', 'primary', 'secondary', 'success', 'warning', 'danger'],
  },
  { id: 'dialog', label: 'Dialog', group: 'kit', scenes: ['open', 'maximized', 'confirm'] },
  { id: 'drawer', label: 'Drawer', group: 'kit', scenes: ['right', 'left'] },
];
