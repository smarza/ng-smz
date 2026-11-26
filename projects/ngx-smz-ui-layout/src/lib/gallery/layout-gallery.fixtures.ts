import { SmzUiMenuItem } from '@ngx-smz/ui-kit';
import { ErrorPagesConfig } from '../errors/errors-pages-service';
import { Footer } from '../layout/component/app.footer';
import { Topbar } from '../layout/component/app.topbar';

/** Dados fixos compartilhados pelas entradas da galeria do layout. Imagens embutidas: nada de rede. */

function svgDataUri(svg: string): string {
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function logo(fill: string): string {
  return svgDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="32" viewBox="0 0 120 32"><rect width="32" height="32" rx="8" fill="${fill}"/><rect x="42" y="10" width="78" height="12" rx="6" fill="${fill}"/></svg>`,
  );
}

export const GALLERY_LOGO = { light: logo('#475569'), dark: logo('#cbd5e1') };

export const GALLERY_AVATAR = svgDataUri(
  '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" fill="#94a3b8"/>' +
    '<circle cx="32" cy="24" r="12" fill="#f1f5f9"/><rect x="10" y="42" width="44" height="30" rx="15" fill="#f1f5f9"/></svg>',
);

export const GALLERY_BACKGROUND = svgDataUri(
  '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" fill="#94a3b8"/>' +
    '<rect width="32" height="32" fill="#64748b"/><rect x="32" y="32" width="32" height="32" fill="#64748b"/></svg>',
);

function noop(): void {}

/**
 * Menu lateral completo. `activePath` é a rota atual (a da própria galeria): o item "Categorias" aponta
 * para ela, fica com `active-route` e expande os ancestrais.
 */
export function galleryMenu(activePath: string): SmzUiMenuItem[] {
  return [
    {
      label: 'Início',
      items: [
        { label: 'Painel', icon: 'fa-solid fa-fw fa-house', command: noop },
        { label: 'Agenda', icon: 'fa-solid fa-fw fa-calendar', command: noop },
      ],
    },
    {
      label: 'Cadastros',
      items: [
        { label: 'Clientes', icon: 'fa-solid fa-fw fa-users', command: noop },
        { label: 'Fornecedores', icon: 'fa-solid fa-fw fa-truck', command: noop },
        {
          label: 'Produtos',
          icon: 'fa-solid fa-fw fa-box',
          items: [
            { label: 'Categorias', icon: 'fa-solid fa-fw fa-tags', routerLink: [activePath] },
            { label: 'Marcas', icon: 'fa-solid fa-fw fa-bookmark', command: noop },
          ],
        },
        {
          label: 'Tabelas de preço',
          icon: 'fa-solid fa-fw fa-table-list',
          items: [
            { label: 'Varejo', icon: 'fa-solid fa-fw fa-store', command: noop },
            { label: 'Atacado', icon: 'fa-solid fa-fw fa-warehouse', command: noop },
          ],
        },
      ],
    },
    { separator: true },
    {
      label: 'Relatórios',
      items: [
        { label: 'Vendas', icon: 'fa-solid fa-fw fa-chart-line', command: noop },
        { label: 'Estoque (desabilitado)', icon: 'fa-solid fa-fw fa-boxes-stacked', disabled: true },
        { label: 'Auditoria (oculto)', icon: 'fa-solid fa-fw fa-shield-halved', visible: false },
        { label: 'Financeiro (claim)', icon: 'fa-solid fa-fw fa-coins', claims: ['financeiro'], command: noop },
      ],
    },
    {
      label: 'Administração (claim)',
      items: [{ label: 'Usuários', icon: 'fa-solid fa-fw fa-user-gear', claims: ['administrador'], command: noop }],
    },
  ];
}

/** Menu curto, sem rota ativa: tudo recolhido. */
export const GALLERY_MENU_SHORT: SmzUiMenuItem[] = [
  {
    label: 'Cadastros',
    items: [
      { label: 'Clientes', icon: 'fa-solid fa-fw fa-users', command: noop },
      { label: 'Fornecedores', icon: 'fa-solid fa-fw fa-truck', command: noop },
      {
        label: 'Produtos',
        icon: 'fa-solid fa-fw fa-box',
        items: [{ label: 'Categorias', icon: 'fa-solid fa-fw fa-tags', command: noop }],
      },
    ],
  },
];

/** Seis níveis de submenu, com a rota ativa no último: cobre os recuos por nível. */
export function galleryDeepMenu(activePath: string): SmzUiMenuItem[] {
  const labels = ['Brasil', 'Sudeste', 'Rio de Janeiro', 'Capital', 'Zona Sul', 'Botafogo'];
  let node: SmzUiMenuItem = { label: 'Loja 12', icon: 'fa-solid fa-fw fa-store', routerLink: [activePath] };
  for (const label of [...labels].reverse()) {
    node = { label, icon: 'fa-solid fa-fw fa-location-dot', items: [node, { label: `Outras em ${label}`, icon: 'fa-solid fa-fw fa-ellipsis', command: noop }] };
  }

  return [{ label: 'Unidades', items: [node] }];
}

export const GALLERY_TOPBAR: Topbar = {
  showMenuToggle: true,
  showBackButton: false,
  showConfigurator: false,
  showDarkModeToggle: true,
  showProfileMenu: true,
  logoPath: GALLERY_LOGO,
  appName: 'Gestão Comercial',
  menuItems: [
    { icon: 'fa-solid fa-bell', label: 'Notificações', tooltip: 'Notificações', callback: noop },
    { icon: 'fa-solid fa-circle-question', label: 'Ajuda', tooltip: 'Ajuda', callback: noop },
  ],
  features: [],
};

export const GALLERY_FOOTER: Footer = {
  leftLogoPath: GALLERY_LOGO,
  version: 'v21.10.0',
  copyright: '© 2026 Gestão Comercial',
};

export const GALLERY_ERRORS: Partial<ErrorPagesConfig> = {
  error: {
    icon: 'fa-solid fa-fw fa-circle-exclamation',
    title: 'Ocorreu um erro',
    message: 'Ocorreu um erro ao carregar a página.',
    imagePath: GALLERY_BACKGROUND,
    backgroundPath: GALLERY_BACKGROUND,
    buttons: [{ label: 'Voltar para a home', url: '/', command: noop, severity: 'danger' }],
  },
  access: {
    icon: 'fa-solid fa-fw fa-lock',
    title: 'Acesso restrito',
    message: 'Você não tem permissão para acessar esta página.',
    imagePath: GALLERY_BACKGROUND,
    backgroundPath: GALLERY_BACKGROUND,
    buttons: [{ label: 'Voltar para a home', url: '/', command: noop, severity: 'warn' }],
  },
  notfound: {
    code: 404,
    title: 'Página não encontrada',
    message: 'A página que você está procurando não foi encontrada.',
    backgroundPath: GALLERY_BACKGROUND,
    links: [],
    buttons: [{ label: 'Voltar para a home', url: '/', command: noop, severity: 'warn' }],
  },
};

/** Página 404 com atalhos e mais de um botão; erro com todas as severidades de botão. */
export const GALLERY_ERRORS_FULL: Partial<ErrorPagesConfig> = {
  ...GALLERY_ERRORS,
  error: {
    icon: 'fa-solid fa-fw fa-circle-exclamation',
    title: 'Ocorreu um erro',
    message: 'Não foi possível concluir a operação. Tente novamente em alguns minutos ou fale com o suporte.',
    imagePath: GALLERY_BACKGROUND,
    backgroundPath: GALLERY_BACKGROUND,
    buttons: [
      { label: 'Primary', url: '/', command: noop, severity: 'primary' },
      { label: 'Secondary', url: '/', command: noop, severity: 'secondary' },
      { label: 'Success', url: '/', command: noop, severity: 'success' },
      { label: 'Info', url: '/', command: noop, severity: 'info' },
      { label: 'Warn', url: '/', command: noop, severity: 'warn' },
      { label: 'Danger', url: '/', command: noop, severity: 'danger' },
      { label: 'Help', url: '/', command: noop, severity: 'help' },
      { label: 'Contrast', url: '/', command: noop, severity: 'contrast' },
    ],
  },
  notfound: {
    code: 404,
    title: 'Página não encontrada',
    message: 'O endereço pode ter mudado. Veja se um destes atalhos ajuda.',
    backgroundPath: GALLERY_BACKGROUND,
    links: [
      { icon: 'fa-solid fa-users', title: 'Clientes', description: 'Cadastro e histórico de clientes', url: '/clientes' },
      { icon: 'fa-solid fa-chart-line', title: 'Relatórios', description: 'Vendas, estoque e financeiro', url: '/relatorios' },
    ],
    buttons: [
      { label: 'Voltar para a home', url: '/', command: noop, severity: 'warn' },
      { label: 'Falar com o suporte', url: '/', command: noop, severity: 'secondary' },
    ],
  },
};
