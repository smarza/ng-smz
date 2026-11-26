/**
 * Configuração da navegação do site de demos.
 * Adicione aqui cada novo componente que tiver página de demo.
 */
export interface DemoNavItem {
  path: string;
  label: string;
}

export interface DemoNavSection {
  id: string;
  label: string;
  items: DemoNavItem[];
}

export const DEMO_NAV_SECTIONS: DemoNavSection[] = [
  {
    id: 'intro',
    label: 'Intro',
    items: [
      { path: '', label: 'Início' },
      { path: 'login-return', label: 'Login return' },
      { path: 'design-system/gallery', label: 'Design System: galeria' },
    ],
  },
  {
    id: 'components',
    label: 'Componentes',
    items: [
      { path: 'cards', label: 'Cards' },
      { path: 'chart', label: 'Chart' },
      { path: 'comments', label: 'Comments' },
      // { path: 'data-info', label: 'Data Info' },
      { path: 'dialogs', label: 'Dialogs' },
      // { path: 'dock', label: 'Dock' },
      { path: 'document', label: 'Document' },
      // { path: 'drag-drop', label: 'Drag & Drop' },
      // { path: 'easy-table', label: 'Easy Table' },
      // { path: 'export-dialog', label: 'Export Dialog' },
      { path: 'faqs', label: 'FAQs' },
      { path: 'forms', label: 'Forms' },
      { path: 'gauge', label: 'Gauge' },
      // { path: 'html-viewer', label: 'HTML Viewer' },
      // { path: 'info-date', label: 'Info Date' },
      // { path: 'menu', label: 'Menu' },
      // { path: 'messages', label: 'Messages' },
      { path: 'multi-tables', label: 'Multi Tables' },
      { path: 'notifications', label: 'Notifications' },
      // { path: 'responsive', label: 'Responsive' },
      // { path: 'side-content', label: 'Side Content' },
      // { path: 'submit', label: 'Submit' },
      // { path: 'svg', label: 'SVG' },
      { path: 'table', label: 'Table' },
      { path: 'timeline', label: 'Timeline' },
      { path: 'toast', label: 'Toast' },
      { path: 'tooltip', label: 'Tooltip' },
      { path: 'tree', label: 'Tree' },
      { path: 'ui-kit', label: 'UI Kit (novo)' },
      { path: 'ui-kit-extras', label: 'UI Kit (extras)' },
      // { path: 'tree-with-details', label: 'Tree With Details' },
      // { path: 'ui-block', label: 'UI Block' },
      // { path: 'ui-guides', label: 'UI Guides' },
      // { path: 'viewport', label: 'Viewport' },
    ],
  },
];
