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
      { path: 'json-render', label: 'JSON Render' },
      { path: 'ui-spec-ui-render', label: 'UI spec + UI render' },
    ],
  },
];
