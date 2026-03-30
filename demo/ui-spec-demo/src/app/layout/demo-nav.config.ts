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
    id: 'demos',
    label: 'Demos',
    items: [
      { path: 'ui-spec-ui-render', label: 'UI spec + ui-spec-host' },
      { path: 'demos/registry-http', label: 'Registry — HTTP (apiCall)' },
      { path: 'demos/registry-router', label: 'Registry — Router (navigate)' },
      { path: 'demos/registry-dispatch', label: 'Registry — dispatch' },
      { path: 'demos/registry-export', label: 'Registry — export_data' },
      { path: 'demos/registry-set-state', label: 'Registry — setState' },
      { path: 'demos/registry-validate-form', label: 'Registry — validateForm + submit' },
    ],
  },
];
