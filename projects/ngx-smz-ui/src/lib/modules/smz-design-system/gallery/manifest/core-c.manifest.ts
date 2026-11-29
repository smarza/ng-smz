import { SmzGalleryManifestEntry } from './gallery-manifest.models';

export const CORE_C_MANIFEST: SmzGalleryManifestEntry[] = [
  { id: 'login', label: 'Login', group: 'core' },
  { id: 'smz-charts', label: 'Charts', group: 'core' },
  { id: 'smz-gauge', label: 'Gauge', group: 'core', scenes: ['no-thresholds'] },
  { id: 'easy-table', label: 'Easy Table', group: 'core', scenes: ['row-menu', 'states'] },
  { id: 'smz-menu', label: 'Menu (core)', group: 'core', scenes: ['open'] },
  { id: 'smz-submit', label: 'Submit', group: 'core' },
  { id: 'smz-svg', label: 'SVG', group: 'core', scenes: ['tooltip'] },
  { id: 'smz-drag-drop', label: 'Drag and Drop', group: 'core' },
  { id: 'smz-data-info', label: 'Data Info', group: 'core', scenes: ['title'] },
  { id: 'smz-html-viewer', label: 'HTML Viewer', group: 'core' },
  { id: 'smz-export-dialog', label: 'Export Dialog', group: 'core', scenes: ['open'] },
  { id: 'smz-dock', label: 'Dock', group: 'core' },
  { id: 'smz-ui-guides', label: 'UI Guides', group: 'core', scenes: ['open', 'last-step'] },
  {
    id: 'smz-theme-editor',
    label: 'Theme Editor',
    group: 'core',
    scenes: ['draft', 'saved', 'sheet', 'tokens-color', 'tokens-search', 'tokens-radius', 'tokens-shadow', 'tokens-duration', 'inspector', 'palette', 'contrast', 'history', 'presets', 'transfer', 'save', 'end-user'],
  },
];
