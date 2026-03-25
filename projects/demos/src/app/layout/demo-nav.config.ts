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
    ],
  },
  {
    id: 'components',
    label: 'Componentes',
    items: [
      { path: 'cards', label: 'Cards' },
      { path: 'chart', label: 'Chart' },
      // { path: 'comments', label: 'Comments' },
      // { path: 'data-info', label: 'Data Info' },
      { path: 'dialogs', label: 'Dialogs' },
      // { path: 'dock', label: 'Dock' },
      { path: 'document', label: 'Document' },
      // { path: 'drag-drop', label: 'Drag & Drop' },
      // { path: 'easy-table', label: 'Easy Table' },
      // { path: 'export-dialog', label: 'Export Dialog' },
      // { path: 'faqs', label: 'FAQs' },
      { path: 'forms', label: 'Forms' },
      { path: 'gauge', label: 'Gauge' },
      // { path: 'html-viewer', label: 'HTML Viewer' },
      // { path: 'info-date', label: 'Info Date' },
      { path: 'json-render', label: 'JSON Render' },
      { path: 'ui-spec-ui-render', label: 'UI spec + UI render' },
      // { path: 'menu', label: 'Menu' },
      // { path: 'messages', label: 'Messages' },
      { path: 'multi-tables', label: 'Multi Tables' },
      // { path: 'responsive', label: 'Responsive' },
      // { path: 'side-content', label: 'Side Content' },
      // { path: 'submit', label: 'Submit' },
      // { path: 'svg', label: 'SVG' },
      { path: 'table', label: 'Table' },
      { path: 'timeline', label: 'Timeline' },
      // { path: 'toast', label: 'Toast' },
      { path: 'tree', label: 'Tree' },
      // { path: 'tree-with-details', label: 'Tree With Details' },
      // { path: 'ui-block', label: 'UI Block' },
      // { path: 'ui-guides', label: 'UI Guides' },
      // { path: 'viewport', label: 'Viewport' },
    ],
  },
  {
    id: 'features',
    label: 'Features',
    items: [
      { path: 'json-render', label: 'Declarative Login' },
      { path: 'ui-spec-ui-render', label: 'UI spec + UI render' },
    ],
  },
];
