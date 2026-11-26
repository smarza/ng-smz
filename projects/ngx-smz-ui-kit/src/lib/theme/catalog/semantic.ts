import { SmzModeValue, SmzTokenDefinition, SmzTokenGroup, SmzTokenUtility, token } from './token.models';

/**
 * Cor semântica. `name` é o sufixo histórico (`primary-hover`): dele saem a variável de cor (`--smz-primary-hover`),
 * a variável legada em canais (`--smz-color-primary-hover`) e o utilitário Tailwind (`bg-ui-primary-hover`).
 */
const color = (name: string, value: string | SmzModeValue, description: string, contrast?: string): SmzTokenDefinition =>
  token('color', value, description, {
    $cssVar: `--smz-${name}`,
    $legacyChannels: `--smz-color-${name}`,
    $utilities: [{ key: 'colors', name: `ui-${name}` }],
    ...(contrast ? { $contrast: contrast } : {}),
  });

const severity = (name: string, label: string, base: SmzModeValue, hover: SmzModeValue, active: SmzModeValue, contrast: SmzModeValue): SmzTokenGroup => ({
  default: color(name, base, `Cor ${label}: fundo de botão sólido, texto e borda de destaque.`),
  hover: color(`${name}-hover`, hover, `Cor ${label} sob o ponteiro.`),
  active: color(`${name}-active`, active, `Cor ${label} pressionada.`),
  contrast: color(`on-${name}`, contrast, `Texto e ícone sobre a cor ${label}.`, `color.${name}.default`),
});

const same = (value: string): SmzModeValue => ({ light: value, dark: value });

const utility = (key: SmzTokenUtility['key'], name: string): SmzTokenUtility => ({ key, name });

/**
 * Camada semântica: papéis. São os `--smz-*` anteriores ao contrato, com os mesmos nomes e valores.
 *
 * Cores: o token é a cor completa (`--smz-primary`, qualquer valor CSS). A variável antiga em canais
 * (`--smz-color-primary: 37 99 235`) continua existindo como alias e como entrada de temas antigos.
 */
export const SMZ_SEMANTIC_TOKENS = {
  color: {
    primary: severity('primary', 'primária',
      { light: '{blue.600}', dark: '{blue.400}' }, { light: '{blue.700}', dark: '{blue.300}' },
      { light: '{blue.800}', dark: '{blue.200}' }, { light: '{white}', dark: '{slate.900}' }),
    danger: severity('danger', 'de perigo', same('{red.600}'), same('{red.700}'), same('{red.800}'), same('{white}')),
    success: severity('success', 'de sucesso', same('{green.600}'), same('{green.700}'), same('{green.800}'), same('{white}')),
    warning: severity('warning', 'de alerta', same('{amber.500}'), same('{amber.600}'), same('{amber.700}'), same('{gray.800}')),
    surface: {
      0: color('surface-0', { light: '{slate.50}', dark: '{slate.950}' }, 'Fundo da página.'),
      1: color('surface-1', { light: '{white}', dark: '{slate.900}' }, 'Fundo de cartões e de campos de formulário.'),
      2: color('surface-2', { light: '{white}', dark: '{slate.800}' }, 'Fundo de overlays: painéis, menus, diálogos.'),
      3: color('surface-3', { light: '{slate.100}', dark: '{slate.700}' }, 'Fundo de item sob o ponteiro e de áreas rebaixadas.'),
    },
    fg: {
      default: color('fg', { light: '{slate.900}', dark: '{slate.100}' }, 'Texto principal.', 'color.surface.1'),
      muted: color('fg-muted', { light: '{slate.600}', dark: '{slate.300}' }, 'Texto secundário.', 'color.surface.1'),
      subtle: color('fg-subtle', same('{slate.400}'), 'Texto de apoio e placeholder.'),
    },
    line: {
      default: color('line', { light: '{slate.200}', dark: '{slate.700}' }, 'Borda e divisor.'),
      strong: color('line-strong', { light: '{slate.300}', dark: '{slate.600}' }, 'Borda de campo de formulário.'),
    },
    focus: color('focus', { light: '{blue.600}', dark: '{blue.400}' }, 'Anel de foco.'),
  },
  font: {
    sans: token('fontFamily', 'system-ui, -apple-system, \'Segoe UI\', Roboto, sans-serif', 'Família de fonte da interface.', {
      $cssVar: '--smz-font-sans', $utilities: [utility('fontFamily', 'ui')],
    }),
    mono: token('fontFamily', 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace', 'Família de fonte monoespaçada.', {
      $cssVar: '--smz-font-mono', $utilities: [utility('fontFamily', 'ui-mono')],
    }),
  },
  text: {
    xs: token('dimension', '0.75rem', 'Tamanho de fonte extra pequeno.', { $cssVar: '--smz-text-xs' }),
    sm: token('dimension', '0.8125rem', 'Tamanho de fonte pequeno.', { $cssVar: '--smz-text-sm' }),
    md: token('dimension', '0.875rem', 'Tamanho de fonte padrão.', { $cssVar: '--smz-text-md' }),
    lg: token('dimension', '1rem', 'Tamanho de fonte grande.', { $cssVar: '--smz-text-lg' }),
    xl: token('dimension', '1.125rem', 'Tamanho de fonte extra grande.', { $cssVar: '--smz-text-xl' }),
    leading: token('number', '1.5', 'Altura de linha.', { $cssVar: '--smz-leading' }),
  },
  control: {
    height: {
      sm: token('dimension', '2rem', 'Altura de controle pequeno (botão, campo).', {
        $cssVar: '--smz-control-h-sm', $density: { compact: '1.75rem', comfortable: '2.5rem' },
        $utilities: [utility('height', 'control-sm'), utility('minHeight', 'control-sm')],
      }),
      md: token('dimension', '2.5rem', 'Altura de controle padrão.', {
        $cssVar: '--smz-control-h', $density: { compact: '2rem', comfortable: '3rem' },
        $utilities: [utility('height', 'control'), utility('minHeight', 'control')],
      }),
      lg: token('dimension', '3rem', 'Altura de controle grande.', {
        $cssVar: '--smz-control-h-lg', $density: { compact: '2.5rem', comfortable: '3.5rem' },
        $utilities: [utility('height', 'control-lg'), utility('minHeight', 'control-lg')],
      }),
    },
    paddingX: {
      sm: token('dimension', '0.75rem', 'Padding horizontal de controle pequeno.', {
        $cssVar: '--smz-control-px-sm', $utilities: [utility('padding', 'control-x-sm')],
      }),
      md: token('dimension', '1rem', 'Padding horizontal de controle padrão.', {
        $cssVar: '--smz-control-px', $density: { compact: '0.75rem', comfortable: '1.25rem' },
        $utilities: [utility('padding', 'control-x')],
      }),
      lg: token('dimension', '1.5rem', 'Padding horizontal de controle grande.', {
        $cssVar: '--smz-control-px-lg', $utilities: [utility('padding', 'control-x-lg')],
      }),
    },
  },
  input: {
    paddingX: {
      sm: token('dimension', '{control.paddingX.sm}', 'Padding horizontal de campo de formulário pequeno.', {
        $cssVar: '--smz-input-px-sm', $utilities: [utility('padding', 'input-x-sm')],
      }),
      md: token('dimension', '{control.paddingX.md}', 'Padding horizontal de campo de formulário.', {
        $cssVar: '--smz-input-px', $utilities: [utility('padding', 'input-x')],
      }),
    },
  },
  radius: {
    control: token('dimension', '0.5rem', 'Raio de controles: botão, campo, item de lista.', {
      $cssVar: '--smz-radius-control', $utilities: [utility('borderRadius', 'control'), utility('borderRadius', 'border')],
    }),
    card: token('dimension', '0.75rem', 'Raio de cartões e painéis.', {
      $cssVar: '--smz-radius-card', $utilities: [utility('borderRadius', 'card')],
    }),
    overlay: token('dimension', '0.75rem', 'Raio de overlays: painel de select, menu, diálogo.', {
      $cssVar: '--smz-radius-overlay', $utilities: [utility('borderRadius', 'overlay')],
    }),
    pill: token('dimension', '9999px', 'Raio "pílula": botão arredondado, tag e badge arredondados, trilho de switch.', {
      $cssVar: '--smz-radius-pill', $utilities: [utility('borderRadius', 'pill')],
    }),
  },
  opacity: {
    disabled: token('number', '0.5', 'Opacidade de controle desabilitado.', {
      $cssVar: '--smz-opacity-disabled', $utilities: [utility('opacity', 'ui-disabled')],
    }),
  },
  shadow: {
    card: token('shadow', '0 1px 2px rgb(0 0 0 / 0.06), 0 1px 3px rgb(0 0 0 / 0.1)', 'Sombra de cartão.', {
      $cssVar: '--smz-shadow-card', $utilities: [utility('boxShadow', 'card')],
    }),
    overlay: token('shadow', '0 8px 24px rgb(0 0 0 / 0.12), 0 2px 6px rgb(0 0 0 / 0.08)', 'Sombra de overlay.', {
      $cssVar: '--smz-shadow-overlay', $utilities: [utility('boxShadow', 'overlay')],
    }),
  },
  duration: {
    default: token('duration', '150ms', 'Duração das transições de estado.', {
      $cssVar: '--smz-duration', $utilities: [utility('transitionDuration', 'ui')],
    }),
  },
} satisfies SmzTokenGroup;
