import { describe, expect, it } from 'vitest';
import { SMZ_TOKENS } from '../catalog/catalog';
import { SMZ_DEFAULT_THEME, defineSmzTheme } from '../engine/define';
import { SmzCssRuleLike, SmzStyleSheetLike, smzIsExpectedLegacyValue, smzLegacyUsageMessages, smzMatchLegacySelectors, smzScanLegacyUsage } from './legacy-usage';

const rule = (selectorText: string, cssText: string): SmzCssRuleLike => ({ selectorText, style: { cssText } });
const sheet = (rules: SmzCssRuleLike[], id?: string): SmzStyleSheetLike => ({ ownerNode: { id }, cssRules: rules });
const blocked: SmzStyleSheetLike = {
  ownerNode: null,
  get cssRules(): ArrayLike<SmzCssRuleLike> {
    throw new Error('SecurityError');
  },
};

const known = new Set(SMZ_TOKENS.flatMap((item) => [item.cssVar, ...(item.$legacyChannels != null ? [item.$legacyChannels] : [])]));
const scan = (sheets: SmzStyleSheetLike[], theme = SMZ_DEFAULT_THEME): ReturnType<typeof smzScanLegacyUsage> => smzScanLegacyUsage(sheets, {
  isExpectedValue: (name, token, value) => smzIsExpectedLegacyValue(theme, name, token, value),
  knownVariables: known,
  skipSheet: (candidate) => (candidate.ownerNode as { id?: string } | null)?.id === 'smz-theme',
});

/** O que as próprias libs põem na página: os aliases de `_legacy-common.scss`, o preset padrão e regras que leem tokens. */
const LIB_SHEET = sheet([
  rule(':root', '--surface-a: rgb(var(--smz-color-surface-1)); --primary-color: rgb(var(--smz-color-primary)); --surface-0: #ffffff; --surface-200: #e2e8f0; --border-radius: 6px; --focus-ring-width: 2px; --maskbg: rgb(0 0 0 / 0.4);'),
  rule(':root', '--smz-color-primary: 37 99 235; --smz-primary: rgb(var(--smz-color-primary)); --smz-table-header-background: var(--smz-surface-1);'),
  rule(':root[data-smz-mode=\'dark\']', '--smz-color-primary: 96 165 250;'),
  rule('.layout-topbar', 'background: var(--smz-layout-topbar-background); height: var(--smz-layout-topbar-height);'),
  rule('.p-datatable .p-datatable-thead > tr > th', 'background-color: var(--smz-table-header-background);'),
  rule('.text-ui-fg', 'color: rgb(var(--smz-color-fg));'),
  rule('.p-datatable-smz-ui-table.p-datatable-xs .p-datatable-thead > tr > th', 'padding: 0.375rem 0.75rem;'),
  rule('.layout-sidebar.layout-sidebar-horizontal', 'width: 100%; border-radius: 0;'),
  rule('.layout-sidebar-blue .layout-sidebar', 'background: blue;'),
]);

describe('relatório de uso legado (desenvolvimento)', () => {
  it('não relata nada para o CSS das próprias libs', () => {
    const usage = scan([LIB_SHEET]);
    expect(usage).toEqual({ defined: [], read: [], unknown: [], selectors: [] });
    expect(smzLegacyUsageMessages(usage)).toEqual([]);
  });

  it('relata variáveis legadas que o app define com valor próprio', () => {
    const usage = scan([LIB_SHEET, sheet([rule(':root', '--surface-a: #fafafa; --smz-color-primary: 151 12 16; --text-color: rgb(var(--smz-color-fg));')])]);
    expect(usage.defined.map((item) => [item.name, item.token])).toEqual([
      ['--surface-a', 'color.surface.1'],
      ['--smz-color-primary', 'color.primary.default'],
    ]);
  });

  it('aceita o valor que o tema aplicado gera (CSS de `smz-theme build` incluído nos estilos)', () => {
    const theme = defineSmzTheme({ name: 'vinho', semantic: { color: { primary: { default: '#970c10' } } } });
    const app = sheet([rule(':root', '--smz-color-primary: 151 12 16;')]);
    expect(scan([app], theme).defined).toEqual([]);
    expect(scan([app]).defined).toHaveLength(1);
  });

  it('relata variáveis legadas lidas, com contagem, e ignora a leitura dos canais --smz-color-*', () => {
    const usage = scan([sheet([
      rule('.minha-barra', 'background: var(--surface-d) !important; color: var(--text-color);'),
      rule('.outra', 'border: 1px solid var(--surface-d); fill: rgb(var(--smz-color-primary));'),
    ])]);
    expect(usage.read).toEqual([
      { name: '--surface-d', token: 'color.line.default', selector: '.minha-barra', count: 2 },
      { name: '--text-color', token: 'color.fg.default', selector: '.minha-barra', count: 1 },
    ]);
  });

  it('relata seletores internos sobrescritos com valor que não vem de token', () => {
    const usage = scan([LIB_SHEET, sheet([
      rule('.layout-wrapper .topbar', 'background-color: #970C10 !important;'),
      rule('.p-datatable .p-datatable-thead > tr > th', 'background: var(--surface-d) !important;'),
      rule('.p-button:disabled', 'opacity: .25;'),
      rule('.p-dialog .minha-classe', 'background: red;'),
      rule('.sem-relacao', 'color: red;'),
    ])]);
    expect(usage.selectors).toEqual([
      { selector: '.layout-wrapper .topbar', property: 'background', tokens: ['layout.topbar.background'] },
      { selector: '.p-datatable .p-datatable-thead > tr > th', property: 'background', tokens: ['table.header.background'] },
      { selector: '.p-button:disabled', property: 'opacity', tokens: ['button.disabled.opacity'] },
    ]);
  });

  describe('regras que a própria lib publica (smarza/ng-smz#161)', () => {
    /** Como o Chromium serializa as regras de `ui-table.css` do core e de `gallery-stage.scss` do layout. */
    const CORE_TABLE = sheet([
      rule('.p-datatable-tfoot > tr > td', 'background: var(--smz-table-footer-background, var(--smz-surface-1)); color: var(--smz-table-footer-color, var(--smz-fg)); ' +
        'border-top: 1px solid var(--smz-table-footer-border-color, var(--smz-line)); border-bottom: 0px;'),
      // `border: 1px solid var(…)` seguido de `border-width`: o CSSOM mostra os longhands do atalho vazios.
      rule('.p-datatable-gridlines .p-datatable-thead > tr > th, .p-datatable-gridlines .p-datatable-tbody > tr > td, .p-datatable-gridlines .p-datatable-tfoot > tr > td',
        'border-top-color: ; border-top-style: ; border-right-color: ; border-right-style: ; border-bottom-color: ; border-bottom-style: ; border-left-color: ; ' +
        'border-left-style: ; border-image-source: ; border-image-slice: ; border-image-width: ; border-image-outset: ; border-image-repeat: ; border-width: 0px 0px 1px 1px;'),
      rule('[data-smz-gallery-layout-stage] .layout-sidebar.layout-sidebar-horizontal', 'width: 100%; border-radius: 0px;'),
    ]);

    it('não acusa a regra que já lê a variável do token recomendado nem o longhand de um atalho com var()', () => {
      expect(scan([LIB_SHEET, CORE_TABLE]).selectors).toEqual([]);
    });

    it('continua acusando a mesma regra escrita pelo app com valor fixo', () => {
      const usage = scan([CORE_TABLE, sheet([
        rule('.p-datatable-tfoot > tr > td', 'border-top: 1px solid #cccccc; border-bottom: 0px;'),
        rule('.p-datatable-gridlines .p-datatable-thead > tr > th, .p-datatable-gridlines .p-datatable-tbody > tr > td, .p-datatable-gridlines .p-datatable-tfoot > tr > td',
          'border-color: rgb(200, 200, 200);'),
      ])]);
      expect(usage.selectors.map((item) => [item.selector, item.property])).toEqual([
        ['.p-datatable-tfoot > tr > td', 'border-color'],
        ['.p-datatable-gridlines .p-datatable-thead > tr > th, .p-datatable-gridlines .p-datatable-tbody > tr > td, .p-datatable-gridlines .p-datatable-tfoot > tr > td', 'border-color'],
      ]);
    });
  });

  it('relata --smz-* fora do catálogo', () => {
    expect(scan([sheet([rule(':root', '--smz-cor-inventada: red; --smz-button-radius: 2px;')])]).unknown).toEqual(['--smz-cor-inventada']);
  });

  it('entra em regras aninhadas (@media), pula folhas ilegíveis e a folha do próprio tema', () => {
    const media: SmzCssRuleLike = { cssRules: [rule('.layout-sidebar', 'width: 20rem;')] };
    const usage = scan([blocked, sheet([rule(':root', '--surface-a: #000000;')], 'smz-theme'), sheet([media])]);
    expect(usage.defined).toEqual([]);
    expect(usage.selectors).toEqual([{ selector: '.layout-sidebar', property: 'width', tokens: ['layout.sidebar.width'] }]);
  });

  it('casa o estado só com a entrada do estado e prefere a entrada mais específica', () => {
    expect(smzMatchLegacySelectors('.layout-wrapper .topbar .topbar-menu', 'background-color').map((entry) => entry.tokens)).toEqual([['layout.sidebar.background']]);
    expect(smzMatchLegacySelectors('.smz-button-danger .p-button:hover', 'background').map((entry) => entry.tokens)).toEqual([['button.outlined.danger.hover.background']]);
    expect(smzMatchLegacySelectors('.p-button:hover', 'border-radius')).toEqual([]);
    expect(smzMatchLegacySelectors('.p-button-text', 'border-radius')).toEqual([]);
  });

  it('monta uma mensagem por assunto, com o token de destino', () => {
    const messages = smzLegacyUsageMessages(scan([sheet([
      rule(':root', '--surface-a: #fafafa;'),
      rule('.layout-topbar', 'background: var(--surface-a);'),
    ])]));
    expect(messages).toHaveLength(3);
    expect(messages[0]).toContain('--surface-a em ":root" -> color.surface.1');
    expect(messages[1]).toContain('{color.surface.1}');
    expect(messages[2]).toContain('layout.topbar.background');
  });
});
