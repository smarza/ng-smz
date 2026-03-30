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
      { path: 'registry-http', label: 'Registry — HTTP (apiCall)' },
      { path: 'registry-router', label: 'Registry — Router (navigate)' },
      { path: 'registry-dispatch', label: 'Registry — dispatch' },
      { path: 'registry-export', label: 'Registry — export_data' },
      { path: 'registry-set-state', label: 'Registry — setState' },
      { path: 'registry-validate-form', label: 'Registry — validateForm + submit' },
      { path: 'protocol-forms', label: 'Protocol — forms' },
      { path: 'manual-spec-json', label: 'Spec JSON manual' },
    ],
  },
];
