// ARQUIVO GERADO: nao edite. Fonte: src/lib/theme (rode `npm run build:design-tokens`).
// Catalogo de tokens e motor de tema do @ngx-smz/ui-kit em JavaScript puro, sem Angular: usado pelo CLI smz-theme.
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);


var stdin_exports = {};
__export(stdin_exports, {
  SMZ_COMPONENT_PROPERTIES: () => SMZ_COMPONENT_PROPERTIES,
  SMZ_CONTRAST_AA: () => SMZ_CONTRAST_AA,
  SMZ_DARK_ROOT_SELECTORS: () => SMZ_DARK_ROOT_SELECTORS,
  SMZ_DEFAULT_THEME: () => SMZ_DEFAULT_THEME,
  SMZ_TOKENS: () => SMZ_TOKENS,
  SMZ_TOKEN_CATALOG: () => SMZ_TOKEN_CATALOG,
  SMZ_TOKEN_GALLERY_ENTRIES: () => SMZ_TOKEN_GALLERY_ENTRIES,
  defineSmzTheme: () => defineSmzTheme,
  smzCatalogSummary: () => smzCatalogSummary,
  smzComposite: () => smzComposite,
  smzContrastRatio: () => smzContrastRatio,
  smzDimensionFactor: () => smzDimensionFactor,
  smzFindToken: () => smzFindToken,
  smzIsTokenDefinition: () => smzIsTokenDefinition,
  smzLiteralTokenValue: () => smzLiteralTokenValue,
  smzLuminance: () => smzLuminance,
  smzParseColor: () => smzParseColor,
  smzRawTokenValue: () => smzRawTokenValue,
  smzThemeCssBlocks: () => smzThemeCssBlocks,
  smzThemeToCss: () => smzThemeToCss,
  smzToChannels: () => smzToChannels,
  smzTokenCssVar: () => smzTokenCssVar,
  smzTokenGalleryEntries: () => smzTokenGalleryEntries,
  smzTokenReferences: () => smzTokenReferences,
  smzTokenVarExpression: () => smzTokenVarExpression,
  token: () => token
});
module.exports = __toCommonJS(stdin_exports);

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/gallery-entries.ts
var SMZ_TOKEN_GALLERY_ENTRIES = {};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/token.models.ts
function smzIsTokenDefinition(node) {
  return typeof node.$type === "string" && "$value" in node;
}
function token($type, $value, $description, extras = {}) {
  return { $type, $value, $description, ...extras };
}

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/helpers.ts
var color = (value, description) => token("color", value, description);
var dimension = (value, description) => token("dimension", value, description);
var fontWeight = (value, description) => token("fontWeight", value, description);
var shadow = (value, description) => token("shadow", value, description);
var duration = (value, description) => token("duration", value, description);
var number = (value, description) => token("number", value, description);
var alpha = (reference, percent) => `color-mix(in srgb, ${reference} ${percent}%, transparent)`;
var SEVERITY_LABELS = {
  primary: "primário",
  secondary: "secundário",
  danger: "de perigo",
  success: "de sucesso",
  warning: "de alerta"
};
var SEVERITY_NAMES = Object.keys(SEVERITY_LABELS);
function bySeverity(build2) {
  return Object.fromEntries(SEVERITY_NAMES.map((name) => [name, build2(name, SEVERITY_LABELS[name])]));
}

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/accordion.ts
var ACCORDION_TOKENS = {
  radius: dimension("{radius.control}", "Raio do acordeão."),
  color: color("{color.fg.default}", "Texto do acordeão."),
  borderColor: color("{color.line.default}", "Borda do acordeão."),
  panel: {
    borderColor: color("{color.line.default}", "Divisor entre os painéis do acordeão.")
  },
  header: {
    gap: dimension("0.5rem", "Espaço entre o título e a seta do cabeçalho do acordeão."),
    paddingX: dimension("1rem", "Padding horizontal do cabeçalho do acordeão."),
    paddingY: dimension("0.75rem", "Padding vertical do cabeçalho do acordeão."),
    fontSize: dimension("{text.md}", "Tamanho de fonte do cabeçalho do acordeão."),
    fontWeight: fontWeight("500", "Peso da fonte do cabeçalho do acordeão."),
    background: color("{color.surface.1}", "Fundo do cabeçalho do acordeão."),
    duration: duration("{duration.default}", "Duração da transição de cor do cabeçalho e do giro da seta do acordeão."),
    hover: {
      background: color("{color.surface.3}", "Fundo do cabeçalho do acordeão sob o ponteiro.")
    },
    focus: {
      ringColor: color("{color.focus}", "Anel de foco do cabeçalho do acordeão.")
    },
    icon: {
      color: color("{color.fg.muted}", "Seta do cabeçalho do acordeão.")
    }
  },
  content: {
    paddingX: dimension("1rem", "Padding horizontal do conteúdo do painel do acordeão."),
    paddingY: dimension("0.75rem", "Padding vertical do conteúdo do painel do acordeão.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/auto-complete.ts
var AUTO_COMPLETE_TOKENS = {
  field: {
    height: dimension("{input.md.height}", "Altura do campo do auto-complete."),
    radius: dimension("{input.radius}", "Raio do campo do auto-complete."),
    paddingX: dimension("{input.md.paddingX}", "Padding horizontal do campo do auto-complete."),
    fontSize: dimension("{input.md.fontSize}", "Tamanho de fonte do campo do auto-complete."),
    background: color("{input.background}", "Fundo do campo do auto-complete."),
    color: color("{input.color}", "Texto digitado no campo do auto-complete."),
    borderColor: color("{input.borderColor}", "Borda do campo do auto-complete."),
    duration: duration("{input.duration}", "Duração da transição de cor do campo do auto-complete."),
    focus: {
      borderColor: color("{input.focus.borderColor}", "Borda do campo do auto-complete em foco."),
      ringColor: color("{input.focus.ringColor}", "Anel de foco do campo do auto-complete.")
    },
    invalid: {
      borderColor: color("{input.invalid.borderColor}", "Borda do campo do auto-complete inválido.")
    },
    disabled: {
      opacity: number("{input.disabled.opacity}", "Opacidade do campo do auto-complete desabilitado.")
    }
  },
  placeholder: {
    color: color("{color.fg.subtle}", "Texto do placeholder do auto-complete.")
  },
  clear: {
    radius: dimension("{radius.pill}", "Raio do botão de limpar do auto-complete."),
    color: color("{color.fg.muted}", "Ícone do botão de limpar do auto-complete."),
    hover: {
      background: color("{color.surface.3}", "Fundo do botão de limpar do auto-complete sob o ponteiro.")
    }
  },
  dropdown: {
    radius: dimension("{radius.control}", "Raio dos cantos direitos do botão de sugestões do auto-complete."),
    color: color("{color.fg.muted}", "Seta do botão de sugestões do auto-complete."),
    hover: {
      color: color("{color.fg.default}", "Seta do botão de sugestões do auto-complete sob o ponteiro.")
    },
    disabled: {
      opacity: number("{opacity.disabled}", "Opacidade do botão de sugestões do auto-complete desabilitado.")
    }
  },
  panel: {
    offset: dimension("4px", "Distância entre o campo e o painel de sugestões do auto-complete."),
    maxHeight: dimension("18rem", "Altura máxima do painel de sugestões do auto-complete."),
    radius: dimension("{radius.overlay}", "Raio do painel de sugestões do auto-complete."),
    fontSize: dimension("{text.md}", "Tamanho de fonte do painel de sugestões do auto-complete."),
    background: color("{color.surface.2}", "Fundo do painel de sugestões do auto-complete."),
    color: color("{color.fg.default}", "Texto do painel de sugestões do auto-complete."),
    borderColor: color("{color.line.default}", "Borda do painel de sugestões do auto-complete."),
    shadow: shadow("{shadow.overlay}", "Sombra do painel de sugestões do auto-complete.")
  },
  list: {
    padding: dimension("0.25rem", "Padding da lista de sugestões do auto-complete.")
  },
  option: {
    radius: dimension("{radius.control}", "Raio da sugestão do auto-complete."),
    paddingX: dimension("0.75rem", "Padding horizontal da sugestão do auto-complete."),
    paddingY: dimension("0.5rem", "Padding vertical da sugestão do auto-complete."),
    hover: {
      background: color("{color.surface.3}", "Fundo da sugestão do auto-complete sob o ponteiro ou ativa pelo teclado.")
    }
  },
  empty: {
    color: color("{color.fg.muted}", "Texto da mensagem de lista vazia do auto-complete.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/badge.ts
var TONE = {
  primary: { background: "{color.primary.default}", color: "{color.primary.contrast}" },
  secondary: { background: "{color.surface.3}", color: "{color.fg.default}" },
  danger: { background: "{color.danger.default}", color: "{color.danger.contrast}" },
  success: { background: "{color.success.default}", color: "{color.success.contrast}" },
  warning: { background: "{color.warning.default}", color: "{color.warning.contrast}" }
};
var BADGE_TOKENS = {
  height: dimension("1.25rem", "Altura do badge."),
  minWidth: dimension("1.25rem", "Largura mínima do badge."),
  paddingX: dimension("0.375rem", "Padding horizontal do badge."),
  radius: dimension("{radius.pill}", "Raio do badge."),
  fontSize: dimension("{text.xs}", "Tamanho de fonte do badge."),
  fontWeight: fontWeight("500", "Peso da fonte do badge."),
  overlay: {
    height: dimension("1rem", "Altura do badge sobreposto a um elemento (`smzBadge`)."),
    minWidth: dimension("1rem", "Largura mínima do badge sobreposto a um elemento (`smzBadge`)."),
    paddingX: dimension("0.25rem", "Padding horizontal do badge sobreposto a um elemento (`smzBadge`).")
  },
  ...bySeverity((name, label) => ({
    background: color(TONE[name].background, `Fundo do badge ${label}.`),
    color: color(TONE[name].color, `Texto do badge ${label}.`)
  }))
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/block-ui.ts
var BLOCK_UI_TOKENS = {
  mask: {
    background: color(alpha("{color.fg.default}", 30), "Fundo da máscara de bloqueio."),
    color: color("{color.surface.1}", "Texto e ícone do conteúdo sobre a máscara de bloqueio."),
    zIndex: number("1000", "Ordem de empilhamento da máscara de bloqueio dentro do elemento bloqueado.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/button.ts
var SOLID = {
  primary: { background: "{color.primary.default}", color: "{color.primary.contrast}", hover: "{color.primary.hover}", active: "{color.primary.active}" },
  secondary: { background: "{color.surface.3}", color: "{color.fg.default}", hover: "{color.line.default}", active: "{color.line.strong}" },
  danger: { background: "{color.danger.default}", color: "{color.danger.contrast}", hover: "{color.danger.hover}", active: "{color.danger.active}" },
  success: { background: "{color.success.default}", color: "{color.success.contrast}", hover: "{color.success.hover}", active: "{color.success.active}" },
  warning: { background: "{color.warning.default}", color: "{color.warning.contrast}", hover: "{color.warning.hover}", active: "{color.warning.active}" }
};
var PLAIN = {
  primary: { color: "{color.primary.default}", borderColor: "{color.primary.default}", hover: alpha("{color.primary.default}", 10) },
  secondary: { color: "{color.fg.default}", borderColor: "{color.line.strong}", hover: "{color.surface.3}" },
  danger: { color: "{color.danger.default}", borderColor: "{color.danger.default}", hover: alpha("{color.danger.default}", 10) },
  success: { color: "{color.success.default}", borderColor: "{color.success.default}", hover: alpha("{color.success.default}", 10) },
  warning: { color: "{color.warning.default}", borderColor: "{color.warning.default}", hover: alpha("{color.warning.default}", 10) }
};
var size = (name, label, text) => ({
  height: dimension(`{control.height.${name}}`, `Altura do botão ${label}.`),
  paddingX: dimension(`{control.paddingX.${name}}`, `Padding horizontal do botão ${label}.`),
  fontSize: dimension(`{text.${text}}`, `Tamanho de fonte do botão ${label}.`),
  iconOnly: {
    width: dimension(`{control.height.${name}}`, `Largura do botão ${label} que só tem ícone.`)
  }
});
var BUTTON_TOKENS = {
  radius: dimension("{radius.control}", "Raio do botão."),
  rounded: {
    radius: dimension("{radius.pill}", "Raio do botão arredondado (`rounded`).")
  },
  gap: dimension("0.5rem", "Espaço entre o ícone e o rótulo do botão."),
  fontWeight: fontWeight("500", "Peso da fonte do rótulo do botão."),
  duration: duration("{duration.default}", "Duração da transição de cor do botão."),
  focus: {
    ringColor: color("{color.focus}", "Cor do anel de foco do botão.")
  },
  disabled: {
    opacity: number("{opacity.disabled}", "Opacidade do botão desabilitado.")
  },
  loading: {
    opacity: number("0.75", "Opacidade do botão em carregamento.")
  },
  spinner: {
    track: {
      opacity: number("0.25", "Opacidade do trilho do indicador de carregamento do botão.")
    }
  },
  sm: size("sm", "pequeno", "sm"),
  md: size("md", "padrão", "md"),
  lg: size("lg", "grande", "lg"),
  solid: bySeverity((name, label) => ({
    background: color(SOLID[name].background, `Fundo do botão sólido ${label}.`),
    color: color(SOLID[name].color, `Texto e ícone do botão sólido ${label}.`),
    borderColor: color("transparent", `Borda do botão sólido ${label}.`),
    hover: {
      background: color(SOLID[name].hover, `Fundo do botão sólido ${label} sob o ponteiro.`)
    },
    active: {
      background: color(SOLID[name].active, `Fundo do botão sólido ${label} pressionado.`)
    }
  })),
  outlined: bySeverity((name, label) => ({
    color: color(PLAIN[name].color, `Texto e ícone do botão com contorno ${label}.`),
    borderColor: color(PLAIN[name].borderColor, `Borda do botão com contorno ${label}.`),
    hover: {
      background: color(PLAIN[name].hover, `Fundo do botão com contorno ${label} sob o ponteiro.`)
    }
  })),
  text: bySeverity((name, label) => ({
    color: color(PLAIN[name].color, `Texto e ícone do botão de texto ${label}.`),
    hover: {
      background: color(PLAIN[name].hover, `Fundo do botão de texto ${label} sob o ponteiro.`)
    }
  }))
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/card.ts
var CARD_TOKENS = {
  radius: dimension("{radius.card}", "Raio do cartão."),
  fontSize: dimension("{text.md}", "Tamanho de fonte do cartão."),
  background: color("{color.surface.1}", "Fundo do cartão."),
  color: color("{color.fg.default}", "Texto do cartão."),
  shadow: shadow("{shadow.card}", "Sombra do cartão."),
  body: {
    gap: dimension("0.5rem", "Espaço entre o título, o subtítulo, o conteúdo e o rodapé do cartão."),
    padding: dimension("1.25rem", "Padding do corpo do cartão.")
  },
  title: {
    fontSize: dimension("{text.xl}", "Tamanho de fonte do título do cartão."),
    fontWeight: fontWeight("600", "Peso da fonte do título do cartão.")
  },
  subtitle: {
    color: color("{color.fg.muted}", "Texto do subtítulo do cartão.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/checkbox.ts
var CHECKBOX_TOKENS = {
  gap: dimension("0.5rem", "Espaço entre a caixa do checkbox e o rótulo."),
  color: color("{color.fg.default}", "Texto do rótulo do checkbox."),
  fontSize: dimension("{text.md}", "Tamanho de fonte do rótulo do checkbox."),
  focus: {
    ringColor: color("{color.focus}", "Cor do anel de foco da caixa do checkbox.")
  },
  disabled: {
    opacity: number("{opacity.disabled}", "Opacidade do checkbox desabilitado.")
  },
  box: {
    size: dimension("1.25rem", "Largura e altura da caixa do checkbox."),
    radius: dimension("0.25rem", "Raio da caixa do checkbox."),
    background: color("{color.surface.1}", "Fundo da caixa do checkbox desmarcado."),
    borderColor: color("{color.line.strong}", "Borda da caixa do checkbox desmarcado."),
    duration: duration("{duration.default}", "Duração da transição de cor da caixa do checkbox."),
    checked: {
      background: color("{color.primary.default}", "Fundo da caixa do checkbox marcado."),
      borderColor: color("{color.primary.default}", "Borda da caixa do checkbox marcado."),
      color: color("{color.primary.contrast}", "Cor do ícone de marcação do checkbox.")
    },
    invalid: {
      borderColor: color("{color.danger.default}", "Borda da caixa do checkbox quando o controle está inválido e sujo.")
    }
  },
  icon: {
    size: dimension("0.875rem", "Largura e altura do ícone de marcação do checkbox.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/color-picker.ts
var COLOR_PICKER_TOKENS = {
  width: dimension("3rem", "Largura da amostra do seletor de cor."),
  height: dimension("{control.height.md}", "Altura da amostra do seletor de cor."),
  padding: dimension("0.25rem", "Padding entre a borda e a cor da amostra do seletor de cor."),
  radius: dimension("{radius.control}", "Raio da amostra do seletor de cor."),
  background: color("{color.surface.1}", "Fundo da amostra do seletor de cor, em volta da cor."),
  borderColor: color("{color.line.strong}", "Borda da amostra do seletor de cor."),
  focus: {
    ringColor: color("{color.focus}", "Cor do anel de foco do seletor de cor.")
  },
  disabled: {
    opacity: number("{opacity.disabled}", "Opacidade do seletor de cor desabilitado.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/data-view.ts
var DATA_VIEW_TOKENS = {
  color: color("{color.fg.default}", "Texto do data-view."),
  header: {
    margin: dimension("0.75rem", "Espaço abaixo do cabeçalho do data-view.")
  },
  footer: {
    margin: dimension("0.75rem", "Espaço acima do rodapé do data-view.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/date-picker.ts
var DATE_PICKER_TOKENS = {
  field: {
    height: dimension("{input.md.height}", "Altura do campo do date-picker."),
    radius: dimension("{input.radius}", "Raio do campo do date-picker."),
    paddingX: dimension("{input.md.paddingX}", "Padding horizontal do campo do date-picker."),
    fontSize: dimension("{input.md.fontSize}", "Tamanho de fonte do campo do date-picker."),
    background: color("{input.background}", "Fundo do campo do date-picker."),
    color: color("{input.color}", "Texto da data no campo do date-picker."),
    borderColor: color("{input.borderColor}", "Borda do campo do date-picker."),
    duration: duration("{input.duration}", "Duração da transição de cor do campo do date-picker."),
    focus: {
      borderColor: color("{input.focus.borderColor}", "Borda do campo do date-picker em foco."),
      ringColor: color("{input.focus.ringColor}", "Anel de foco do campo do date-picker.")
    },
    invalid: {
      borderColor: color("{input.invalid.borderColor}", "Borda do campo do date-picker inválido.")
    },
    disabled: {
      opacity: number("{input.disabled.opacity}", "Opacidade do campo do date-picker desabilitado.")
    }
  },
  placeholder: {
    color: color("{color.fg.subtle}", "Texto do placeholder do date-picker.")
  },
  icon: {
    radius: dimension("{radius.control}", "Raio dos cantos direitos do botão de calendário do date-picker."),
    color: color("{color.fg.muted}", "Ícone do botão de calendário do date-picker."),
    hover: {
      color: color("{color.fg.default}", "Ícone do botão de calendário do date-picker sob o ponteiro.")
    },
    disabled: {
      opacity: number("{opacity.disabled}", "Opacidade do botão de calendário do date-picker desabilitado.")
    }
  },
  panel: {
    offset: dimension("4px", "Distância entre o campo e o painel do date-picker."),
    width: dimension("18rem", "Largura do painel do date-picker."),
    padding: dimension("0.75rem", "Padding do painel do date-picker."),
    radius: dimension("{radius.overlay}", "Raio do painel do date-picker."),
    fontSize: dimension("{text.md}", "Tamanho de fonte do painel do date-picker."),
    background: color("{color.surface.2}", "Fundo do painel do date-picker."),
    color: color("{color.fg.default}", "Texto do painel do date-picker."),
    borderColor: color("{color.line.default}", "Borda do painel do date-picker."),
    shadow: shadow("{shadow.overlay}", "Sombra do painel do date-picker.")
  },
  header: {
    gap: dimension("0.25rem", "Espaço entre a navegação e o título (mês e ano) do date-picker."),
    fontWeight: fontWeight("500", "Peso da fonte do título (mês e ano) do date-picker.")
  },
  button: {
    hover: {
      background: color("{color.surface.3}", "Fundo dos botões do painel do date-picker sob o ponteiro: navegação, título, hora e AM/PM.")
    }
  },
  nav: {
    radius: dimension("{radius.pill}", "Raio dos botões de mês anterior e seguinte do date-picker.")
  },
  title: {
    radius: dimension("{radius.control}", "Raio dos botões de mês e ano no título do date-picker."),
    paddingX: dimension("0.5rem", "Padding horizontal dos botões de mês e ano no título do date-picker."),
    paddingY: dimension("0.25rem", "Padding vertical dos botões de mês e ano no título do date-picker.")
  },
  grid: {
    gap: dimension("0.25rem", "Espaço entre as linhas de dias e entre as células de mês e ano do date-picker.")
  },
  weekday: {
    paddingY: dimension("0.25rem", "Padding vertical do nome do dia da semana no date-picker."),
    fontSize: dimension("{text.xs}", "Tamanho de fonte do nome do dia da semana no date-picker."),
    fontWeight: fontWeight("500", "Peso da fonte do nome do dia da semana no date-picker."),
    color: color("{color.fg.muted}", "Texto do nome do dia da semana no date-picker.")
  },
  day: {
    radius: dimension("{radius.pill}", "Raio do dia no calendário do date-picker."),
    fontSize: dimension("{text.sm}", "Tamanho de fonte do dia no calendário do date-picker."),
    duration: duration("{duration.default}", "Duração da transição de cor do dia no calendário do date-picker."),
    hover: {
      background: color("{color.surface.3}", "Fundo do dia sob o ponteiro no date-picker.")
    },
    selected: {
      background: color("{color.primary.default}", "Fundo do dia selecionado no date-picker."),
      color: color("{color.primary.contrast}", "Texto do dia selecionado no date-picker.")
    },
    range: {
      background: color(alpha("{color.primary.default}", 10), "Fundo dos dias dentro do intervalo selecionado no date-picker."),
      color: color("{color.primary.default}", "Texto dos dias dentro do intervalo selecionado no date-picker.")
    },
    today: {
      borderColor: color("{color.primary.default}", "Borda do dia de hoje no date-picker."),
      color: color("{color.primary.default}", "Texto do dia de hoje no date-picker.")
    },
    outside: {
      color: color("{color.fg.subtle}", "Texto dos dias de outro mês no date-picker.")
    },
    disabled: {
      opacity: number("0.4", "Opacidade do dia fora dos limites mínimo e máximo no date-picker.")
    }
  },
  cell: {
    radius: dimension("{radius.control}", "Raio da célula de mês ou de ano do date-picker."),
    paddingX: dimension("0.5rem", "Padding horizontal da célula de mês ou de ano do date-picker."),
    paddingY: dimension("0.75rem", "Padding vertical da célula de mês ou de ano do date-picker."),
    fontSize: dimension("{text.sm}", "Tamanho de fonte da célula de mês ou de ano do date-picker."),
    hover: {
      background: color("{color.surface.3}", "Fundo da célula de mês ou de ano sob o ponteiro no date-picker.")
    },
    selected: {
      background: color(alpha("{color.primary.default}", 10), "Fundo do mês ou do ano em exibição no date-picker."),
      color: color("{color.primary.default}", "Texto do mês ou do ano em exibição no date-picker.")
    }
  },
  time: {
    gap: dimension("0.25rem", "Espaço entre hora, minuto e segundo no date-picker."),
    fontSize: dimension("{text.lg}", "Tamanho de fonte da hora no date-picker."),
    borderColor: color("{color.line.default}", "Divisor entre o calendário e a hora do date-picker."),
    step: {
      radius: dimension("0.25rem", "Raio dos botões de aumentar e diminuir a hora do date-picker.")
    }
  },
  ampm: {
    radius: dimension("{radius.control}", "Raio do botão AM/PM do date-picker."),
    fontSize: dimension("{text.sm}", "Tamanho de fonte do botão AM/PM do date-picker."),
    borderColor: color("{color.line.strong}", "Borda do botão AM/PM do date-picker.")
  },
  buttonbar: {
    borderColor: color("{color.line.default}", "Divisor acima da barra de botões do date-picker."),
    button: {
      radius: dimension("{radius.control}", 'Raio dos botões "hoje" e "limpar" do date-picker.'),
      paddingX: dimension("0.75rem", 'Padding horizontal dos botões "hoje" e "limpar" do date-picker.'),
      paddingY: dimension("0.25rem", 'Padding vertical dos botões "hoje" e "limpar" do date-picker.'),
      fontSize: dimension("{text.sm}", 'Tamanho de fonte dos botões "hoje" e "limpar" do date-picker.'),
      color: color("{color.primary.default}", 'Texto dos botões "hoje" e "limpar" do date-picker.'),
      hover: {
        background: color(alpha("{color.primary.default}", 10), 'Fundo dos botões "hoje" e "limpar" do date-picker sob o ponteiro.')
      }
    }
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/dialog.ts
var DIALOG_TOKENS = {
  maxWidth: dimension("95vw", "Largura máxima do dialog (fora do modo maximizado)."),
  maxHeight: dimension("90vh", "Altura máxima do dialog (fora do modo maximizado)."),
  radius: dimension("{radius.overlay}", "Raio do dialog."),
  maximized: {
    radius: dimension("0", "Raio do dialog maximizado, que ocupa a tela toda.")
  },
  background: color("{color.surface.2}", "Fundo do dialog."),
  color: color("{color.fg.default}", "Texto do dialog."),
  borderColor: color("{color.line.default}", "Borda do dialog."),
  shadow: shadow("{shadow.overlay}", "Sombra do dialog."),
  header: {
    gap: dimension("1rem", "Espaço entre o título e as ações do cabeçalho do dialog."),
    paddingX: dimension("1rem", "Padding horizontal do cabeçalho do dialog."),
    paddingY: dimension("0.75rem", "Padding vertical do cabeçalho do dialog."),
    borderColor: color("{color.line.default}", "Divisor abaixo do cabeçalho do dialog.")
  },
  title: {
    fontSize: dimension("{text.lg}", "Tamanho de fonte do título do dialog."),
    fontWeight: fontWeight("500", "Peso da fonte do título do dialog.")
  },
  actions: {
    gap: dimension("0.25rem", "Espaço entre os botões de maximizar e fechar do dialog.")
  },
  action: {
    radius: dimension("{radius.pill}", "Raio dos botões de maximizar e fechar do dialog."),
    color: color("{color.fg.muted}", "Ícone dos botões de maximizar e fechar do dialog."),
    duration: duration("{duration.default}", "Duração da transição de cor dos botões de maximizar e fechar do dialog."),
    hover: {
      background: color("{color.surface.3}", "Fundo dos botões de maximizar e fechar do dialog sob o ponteiro.")
    },
    focus: {
      ringColor: color("{color.focus}", "Anel de foco dos botões de maximizar e fechar do dialog.")
    }
  },
  content: {
    padding: dimension("1rem", "Padding da área de conteúdo do dialog.")
  },
  footer: {
    gap: dimension("0.5rem", "Espaço entre os botões do rodapé do dialog."),
    paddingX: dimension("1rem", "Padding horizontal do rodapé do dialog."),
    paddingY: dimension("0.75rem", "Padding vertical do rodapé do dialog."),
    borderColor: color("{color.line.default}", "Divisor acima do rodapé do dialog.")
  },
  confirm: {
    gap: dimension("0.75rem", "Espaço entre o ícone e a mensagem da confirmação."),
    fontSize: dimension("{text.md}", "Tamanho de fonte da mensagem da confirmação."),
    color: color("{color.fg.default}", "Texto da mensagem da confirmação."),
    icon: {
      fontSize: dimension("{text.xl}", "Tamanho do ícone da confirmação."),
      color: color("{color.warning.default}", "Cor do ícone da confirmação.")
    },
    actions: {
      gap: dimension("0.5rem", "Espaço entre os botões de rejeitar e aceitar da confirmação.")
    }
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/divider.ts
var DIVIDER_TOKENS = {
  background: color("{color.line.default}", "Cor da linha do divisor."),
  size: dimension("1px", "Espessura da linha do divisor."),
  horizontal: {
    margin: dimension("1rem", "Margem acima e abaixo do divisor horizontal.")
  },
  vertical: {
    margin: dimension("0.75rem", "Margem à esquerda e à direita do divisor vertical.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/drawer.ts
var DRAWER_TOKENS = {
  width: dimension("20rem", "Largura do drawer aberto à esquerda ou à direita."),
  height: dimension("20rem", "Altura do drawer aberto no topo ou na base."),
  background: color("{color.surface.2}", "Fundo do drawer."),
  color: color("{color.fg.default}", "Texto do drawer."),
  borderColor: color("{color.line.default}", "Borda do drawer no lado voltado para a página."),
  shadow: shadow("{shadow.overlay}", "Sombra do drawer."),
  header: {
    gap: dimension("1rem", "Espaço entre o título e o botão fechar do drawer."),
    paddingX: dimension("1rem", "Padding horizontal do cabeçalho do drawer."),
    paddingY: dimension("0.75rem", "Padding vertical do cabeçalho do drawer."),
    borderColor: color("{color.line.default}", "Divisor abaixo do cabeçalho do drawer.")
  },
  title: {
    fontSize: dimension("{text.lg}", "Tamanho de fonte do título do drawer."),
    fontWeight: fontWeight("500", "Peso da fonte do título do drawer.")
  },
  close: {
    radius: dimension("{radius.pill}", "Raio do botão fechar do drawer."),
    color: color("{color.fg.muted}", "Ícone do botão fechar do drawer."),
    duration: duration("{duration.default}", "Duração da transição de cor do botão fechar do drawer."),
    hover: {
      background: color("{color.surface.3}", "Fundo do botão fechar do drawer sob o ponteiro.")
    },
    focus: {
      ringColor: color("{color.focus}", "Anel de foco do botão fechar do drawer.")
    }
  },
  footer: {
    paddingX: dimension("1rem", "Padding horizontal do rodapé do drawer."),
    paddingY: dimension("0.75rem", "Padding vertical do rodapé do drawer."),
    borderColor: color("{color.line.default}", "Divisor acima do rodapé do drawer.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/file-upload.ts
var FILE_UPLOAD_TOKENS = {
  color: color("{color.fg.default}", "Texto da seleção de arquivos: botão de escolher e nome dos arquivos."),
  fontSize: dimension("{text.md}", "Tamanho de fonte da seleção de arquivos."),
  duration: duration("{duration.default}", "Duração da transição de cor da área de soltar e do botão de escolher."),
  disabled: {
    opacity: number("{opacity.disabled}", "Opacidade da área de soltar quando a seleção de arquivos está desabilitada.")
  },
  dropzone: {
    background: color("{color.surface.1}", "Fundo da área de soltar arquivos."),
    borderColor: color("{color.line.strong}", "Borda tracejada da área de soltar arquivos."),
    radius: dimension("{radius.card}", "Raio da área de soltar arquivos."),
    padding: dimension("1.5rem", "Padding da área de soltar arquivos."),
    gap: dimension("0.5rem", "Espaço entre o botão de escolher e o texto de apoio da área de soltar."),
    dragging: {
      background: color(alpha("{color.primary.default}", 10), "Fundo da área de soltar enquanto um arquivo é arrastado sobre ela."),
      borderColor: color("{color.primary.default}", "Borda da área de soltar enquanto um arquivo é arrastado sobre ela.")
    }
  },
  button: {
    borderColor: color("{color.line.strong}", "Borda do botão de escolher arquivo."),
    radius: dimension("{radius.control}", "Raio do botão de escolher arquivo."),
    paddingX: dimension("{control.paddingX.md}", "Padding horizontal do botão de escolher arquivo."),
    paddingY: dimension("0.5rem", "Padding vertical do botão de escolher arquivo."),
    fontWeight: fontWeight("500", "Peso da fonte do botão de escolher arquivo."),
    hover: {
      background: color("{color.surface.3}", "Fundo do botão de escolher arquivo sob o ponteiro.")
    },
    focus: {
      ringColor: color("{color.focus}", "Cor do anel de foco do botão de escolher arquivo.")
    }
  },
  hint: {
    color: color("{color.fg.muted}", 'Texto de apoio da área de soltar ("ou arraste aqui").'),
    fontSize: dimension("{text.sm}", "Tamanho de fonte do texto de apoio da área de soltar.")
  },
  list: {
    gap: dimension("0.5rem", "Espaço entre os arquivos escolhidos.")
  },
  item: {
    borderColor: color("{color.line.default}", "Borda do arquivo escolhido."),
    radius: dimension("{radius.control}", "Raio do arquivo escolhido."),
    paddingX: dimension("0.75rem", "Padding horizontal do arquivo escolhido."),
    paddingY: dimension("0.5rem", "Padding vertical do arquivo escolhido."),
    gap: dimension("0.5rem", "Espaço entre o nome do arquivo escolhido e o botão de remover."),
    meta: {
      color: color("{color.fg.muted}", "Texto do tamanho do arquivo escolhido."),
      fontSize: dimension("{text.sm}", "Tamanho de fonte do tamanho do arquivo escolhido.")
    }
  },
  remove: {
    size: dimension("1.5rem", "Largura e altura do botão de remover arquivo."),
    radius: dimension("{radius.pill}", "Raio do botão de remover arquivo."),
    color: color("{color.fg.muted}", "Ícone do botão de remover arquivo."),
    hover: {
      background: color("{color.surface.3}", "Fundo do botão de remover arquivo sob o ponteiro.")
    }
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/float-label.ts
var FLOAT_LABEL_TOKENS = {
  label: {
    color: color("{color.fg.subtle}", "Cor do rótulo flutuante."),
    fontSize: dimension("{text.md}", "Tamanho de fonte do rótulo flutuante em repouso, sobre o campo vazio."),
    duration: duration("{duration.default}", "Duração da transição do rótulo flutuante entre o repouso e a posição flutuada."),
    floated: {
      fontSize: dimension("{text.xs}", "Tamanho de fonte do rótulo flutuante quando flutua (campo em foco ou preenchido).")
    }
  },
  on: {
    label: {
      background: color("{color.surface.1}", "Fundo do rótulo que flutua sobre a borda do campo (variante `on`)."),
      paddingX: dimension("0.25rem", "Padding horizontal do rótulo que flutua sobre a borda do campo (variante `on`).")
    }
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/icon-field.ts
var ICON_FIELD_TOKENS = {
  icon: {
    color: color("{color.fg.muted}", "Cor do ícone sobreposto ao campo."),
    offset: dimension("0.75rem", "Distância do ícone até a borda esquerda do campo.")
  },
  input: {
    padding: dimension("2.25rem", "Padding esquerdo do campo que tem ícone sobreposto.")
  },
  group: {
    joined: {
      radius: dimension("0", "Raio dos cantos em que um item do grupo de input encosta no vizinho.")
    }
  },
  addon: {
    background: color("{color.surface.3}", "Fundo do complemento do grupo de input."),
    color: color("{color.fg.muted}", "Texto e ícone do complemento do grupo de input."),
    borderColor: color("{color.line.strong}", "Borda do complemento do grupo de input."),
    radius: dimension("{radius.control}", "Raio do complemento do grupo de input."),
    paddingX: dimension("{input.paddingX.sm}", "Padding horizontal do complemento do grupo de input."),
    fontSize: dimension("{text.md}", "Tamanho de fonte do complemento do grupo de input.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/input.ts
var INPUT_TOKENS = {
  background: color("{color.surface.1}", "Fundo do campo de texto."),
  color: color("{color.fg.default}", "Texto digitado no campo de texto."),
  borderColor: color("{color.line.strong}", "Borda do campo de texto."),
  radius: dimension("{radius.control}", "Raio do campo de texto."),
  duration: duration("{duration.default}", "Duração da transição de cor do campo de texto."),
  placeholder: {
    color: color("{color.fg.subtle}", "Texto de placeholder do campo de texto.")
  },
  focus: {
    borderColor: color("{color.focus}", "Borda do campo de texto em foco."),
    ringColor: color("{color.focus}", "Anel de foco do campo de texto.")
  },
  invalid: {
    borderColor: color("{color.danger.default}", "Borda do campo de texto inválido.")
  },
  disabled: {
    opacity: number("{opacity.disabled}", "Opacidade do campo de texto desabilitado.")
  },
  sm: {
    height: dimension("{control.height.sm}", "Altura do campo de texto pequeno."),
    paddingX: dimension("{input.paddingX.sm}", "Padding horizontal do campo de texto pequeno."),
    fontSize: dimension("{text.sm}", "Tamanho de fonte do campo de texto pequeno.")
  },
  md: {
    height: dimension("{control.height.md}", "Altura do campo de texto padrão."),
    paddingX: dimension("{input.paddingX.md}", "Padding horizontal do campo de texto padrão e da área de texto."),
    fontSize: dimension("{text.md}", "Tamanho de fonte do campo de texto padrão e da área de texto.")
  },
  lg: {
    height: dimension("{control.height.lg}", "Altura do campo de texto grande."),
    paddingX: dimension("{control.paddingX.lg}", "Padding horizontal do campo de texto grande."),
    fontSize: dimension("{text.lg}", "Tamanho de fonte do campo de texto grande.")
  },
  textarea: {
    height: dimension("{control.height.md}", "Altura mínima da área de texto."),
    paddingY: dimension("0.5rem", "Padding vertical da área de texto.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/input-mask.ts
var INPUT_MASK_TOKENS = {
  background: color("{input.background}", "Fundo do campo com máscara."),
  color: color("{input.color}", "Texto digitado no campo com máscara."),
  borderColor: color("{input.borderColor}", "Borda do campo com máscara."),
  radius: dimension("{input.radius}", "Raio do campo com máscara."),
  height: dimension("{input.md.height}", "Altura do campo com máscara."),
  paddingX: dimension("{input.md.paddingX}", "Padding horizontal do campo com máscara."),
  fontSize: dimension("{input.md.fontSize}", "Tamanho de fonte do campo com máscara."),
  duration: duration("{input.duration}", "Duração da transição de cor do campo com máscara."),
  placeholder: {
    color: color("{input.placeholder.color}", "Texto de placeholder do campo com máscara.")
  },
  focus: {
    borderColor: color("{input.focus.borderColor}", "Borda do campo com máscara em foco."),
    ringColor: color("{input.focus.ringColor}", "Anel de foco do campo com máscara.")
  },
  invalid: {
    borderColor: color("{input.invalid.borderColor}", "Borda do campo com máscara quando o controle está inválido e sujo.")
  },
  disabled: {
    opacity: number("{input.disabled.opacity}", "Opacidade do campo com máscara desabilitado.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/input-number.ts
var INPUT_NUMBER_TOKENS = {
  background: color("{input.background}", "Fundo do campo numérico."),
  color: color("{input.color}", "Texto digitado no campo numérico."),
  borderColor: color("{input.borderColor}", "Borda do campo numérico."),
  radius: dimension("{input.radius}", "Raio do campo numérico."),
  height: dimension("{input.md.height}", "Altura do campo numérico."),
  paddingX: dimension("{input.md.paddingX}", "Padding horizontal do campo numérico."),
  fontSize: dimension("{input.md.fontSize}", "Tamanho de fonte do campo numérico."),
  duration: duration("{input.duration}", "Duração da transição de cor do campo numérico."),
  placeholder: {
    color: color("{input.placeholder.color}", "Texto de placeholder do campo numérico.")
  },
  focus: {
    borderColor: color("{input.focus.borderColor}", "Borda do campo numérico em foco."),
    ringColor: color("{input.focus.ringColor}", "Anel de foco do campo numérico.")
  },
  disabled: {
    opacity: number("{input.disabled.opacity}", "Opacidade do campo numérico desabilitado.")
  },
  clear: {
    size: dimension("1.5rem", "Largura e altura do botão de limpar do campo numérico."),
    radius: dimension("{radius.pill}", "Raio do botão de limpar do campo numérico."),
    color: color("{color.fg.muted}", "Ícone do botão de limpar do campo numérico."),
    hover: {
      background: color("{color.surface.3}", "Fundo do botão de limpar do campo numérico sob o ponteiro.")
    }
  },
  stepper: {
    radius: dimension("{radius.control}", "Raio do lado direito do grupo de botões de incremento do campo numérico."),
    borderColor: color("{color.line.strong}", "Divisores do grupo de botões de incremento do campo numérico."),
    button: {
      background: color("{color.surface.1}", "Fundo dos botões de aumentar e diminuir do campo numérico."),
      color: color("{color.fg.muted}", "Ícone dos botões de aumentar e diminuir do campo numérico."),
      hover: {
        background: color("{color.surface.3}", "Fundo dos botões de aumentar e diminuir do campo numérico sob o ponteiro.")
      },
      disabled: {
        opacity: number("{opacity.disabled}", "Opacidade dos botões de aumentar e diminuir do campo numérico desabilitado.")
      }
    }
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/listbox.ts
var LISTBOX_TOKENS = {
  radius: dimension("{radius.control}", "Raio da listbox."),
  fontSize: dimension("{text.md}", "Tamanho de fonte da listbox."),
  background: color("{color.surface.1}", "Fundo da listbox."),
  color: color("{color.fg.default}", "Texto da listbox."),
  borderColor: color("{color.line.default}", "Borda da listbox."),
  header: {
    padding: dimension("0.5rem", "Padding do cabeçalho da listbox."),
    borderColor: color("{color.line.default}", "Divisor abaixo do cabeçalho da listbox.")
  },
  filter: {
    padding: dimension("0.5rem", "Padding da área do filtro da listbox."),
    borderColor: color("{color.line.default}", "Divisor abaixo do filtro da listbox.")
  },
  footer: {
    padding: dimension("0.5rem", "Padding do rodapé da listbox."),
    borderColor: color("{color.line.default}", "Divisor acima do rodapé da listbox.")
  },
  list: {
    padding: dimension("0.25rem", "Padding da lista de itens da listbox.")
  },
  option: {
    gap: dimension("0.5rem", "Espaço entre a caixa de marcação e o rótulo do item da listbox."),
    radius: dimension("{radius.control}", "Raio do item da listbox."),
    paddingX: dimension("0.75rem", "Padding horizontal do item da listbox."),
    paddingY: dimension("0.5rem", "Padding vertical do item da listbox."),
    focus: {
      ringColor: color("{color.focus}", "Anel de foco do item da listbox.")
    },
    hover: {
      background: color("{color.surface.3}", "Fundo do item da listbox sob o ponteiro.")
    },
    selected: {
      background: color(alpha("{color.primary.default}", 10), "Fundo do item selecionado da listbox."),
      color: color("{color.primary.default}", "Texto do item selecionado da listbox.")
    },
    disabled: {
      opacity: number("{opacity.disabled}", "Opacidade do item desabilitado da listbox.")
    }
  },
  checkbox: {
    radius: dimension("0.25rem", "Raio da caixa de marcação da listbox."),
    background: color("{color.surface.1}", "Fundo da caixa de marcação desmarcada da listbox."),
    borderColor: color("{color.line.strong}", "Borda da caixa de marcação desmarcada da listbox."),
    checked: {
      background: color("{color.primary.default}", "Fundo da caixa de marcação marcada da listbox."),
      color: color("{color.primary.contrast}", "Ícone da caixa de marcação marcada da listbox."),
      borderColor: color("{color.primary.default}", "Borda da caixa de marcação marcada da listbox.")
    }
  },
  empty: {
    color: color("{color.fg.muted}", "Texto da mensagem de lista vazia da listbox.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/menu.ts
var MENU_TOKENS = {
  minWidth: dimension("12rem", "Largura mínima do menu."),
  padding: dimension("0.25rem", "Padding do menu."),
  radius: dimension("{radius.overlay}", "Raio do menu."),
  background: color("{color.surface.2}", "Fundo do menu."),
  color: color("{color.fg.default}", "Texto do menu."),
  borderColor: color("{color.line.default}", "Borda do menu."),
  popup: {
    offset: dimension("4px", "Distância entre o gatilho e o menu popup."),
    shadow: shadow("{shadow.overlay}", "Sombra do menu popup.")
  },
  item: {
    gap: dimension("0.5rem", "Espaço entre o ícone, o rótulo e o selo do item do menu."),
    radius: dimension("{radius.control}", "Raio do item do menu."),
    paddingX: dimension("0.75rem", "Padding horizontal do item do menu."),
    paddingY: dimension("0.5rem", "Padding vertical do item do menu."),
    fontSize: dimension("{text.md}", "Tamanho de fonte do item do menu."),
    color: color("{color.fg.default}", "Texto e ícone do item do menu."),
    duration: duration("{duration.default}", "Duração da transição de cor do item do menu."),
    hover: {
      background: color("{color.surface.3}", "Fundo do item do menu sob o ponteiro.")
    },
    focus: {
      ringColor: color("{color.focus}", "Anel de foco do item do menu.")
    },
    disabled: {
      opacity: number("{opacity.disabled}", "Opacidade do item desabilitado do menu.")
    }
  },
  badge: {
    radius: dimension("{radius.pill}", "Raio do selo do item do menu."),
    paddingX: dimension("0.375rem", "Padding horizontal do selo do item do menu."),
    fontSize: dimension("{text.xs}", "Tamanho de fonte do selo do item do menu."),
    background: color("{color.primary.default}", "Fundo do selo do item do menu."),
    color: color("{color.primary.contrast}", "Texto do selo do item do menu.")
  },
  group: {
    paddingX: dimension("0.75rem", "Padding horizontal do rótulo de grupo do menu."),
    paddingY: dimension("0.375rem", "Padding vertical do rótulo de grupo do menu."),
    fontSize: dimension("{text.xs}", "Tamanho de fonte do rótulo de grupo do menu."),
    fontWeight: fontWeight("500", "Peso da fonte do rótulo de grupo do menu."),
    color: color("{color.fg.muted}", "Texto do rótulo de grupo do menu.")
  },
  separator: {
    background: color("{color.line.default}", "Cor do separador do menu.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/message.ts
var TONE2 = {
  primary: { borderColor: alpha("{color.primary.default}", 30), background: alpha("{color.primary.default}", 10), color: "{color.primary.default}" },
  secondary: { borderColor: "{color.line.default}", background: "{color.surface.3}", color: "{color.fg.default}" },
  danger: { borderColor: alpha("{color.danger.default}", 30), background: alpha("{color.danger.default}", 10), color: "{color.danger.default}" },
  success: { borderColor: alpha("{color.success.default}", 30), background: alpha("{color.success.default}", 10), color: "{color.success.default}" },
  warning: { borderColor: alpha("{color.warning.default}", 40), background: alpha("{color.warning.default}", 10), color: "{color.warning.default}" }
};
var MESSAGE_TOKENS = {
  gap: dimension("0.5rem", "Espaço entre o ícone e o texto da mensagem."),
  radius: dimension("{radius.control}", "Raio da mensagem."),
  borderWidth: dimension("1px", "Espessura da borda da mensagem."),
  paddingX: dimension("0.75rem", "Padding horizontal da mensagem."),
  paddingY: dimension("0.5rem", "Padding vertical da mensagem."),
  fontSize: dimension("{text.md}", "Tamanho de fonte da mensagem."),
  ...bySeverity((name, label) => ({
    borderColor: color(TONE2[name].borderColor, `Borda da mensagem ${label}.`),
    background: color(TONE2[name].background, `Fundo da mensagem ${label}.`),
    color: color(TONE2[name].color, `Texto e ícone da mensagem ${label}.`)
  }))
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/multi-select.ts
var MULTI_SELECT_TOKENS = {
  trigger: {
    height: dimension("{input.md.height}", "Altura do campo do multi-select."),
    gap: dimension("0.5rem", "Espaço entre o valor, o botão de limpar e a seta do multi-select."),
    radius: dimension("{input.radius}", "Raio do campo do multi-select."),
    paddingX: dimension("{input.md.paddingX}", "Padding horizontal do campo do multi-select."),
    fontSize: dimension("{input.md.fontSize}", "Tamanho de fonte do campo do multi-select."),
    background: color("{input.background}", "Fundo do campo do multi-select."),
    color: color("{input.color}", "Texto dos valores selecionados no campo do multi-select."),
    borderColor: color("{input.borderColor}", "Borda do campo do multi-select."),
    duration: duration("{input.duration}", "Duração da transição de cor do campo do multi-select."),
    focus: {
      borderColor: color("{input.focus.borderColor}", "Borda do campo do multi-select em foco."),
      ringColor: color("{input.focus.ringColor}", "Anel de foco do campo do multi-select.")
    },
    invalid: {
      borderColor: color("{input.invalid.borderColor}", "Borda do campo do multi-select quando o controle está inválido e sujo.")
    },
    disabled: {
      opacity: number("{input.disabled.opacity}", "Opacidade do campo do multi-select desabilitado.")
    }
  },
  placeholder: {
    color: color("{input.placeholder.color}", "Texto do placeholder do multi-select.")
  },
  clear: {
    radius: dimension("{radius.pill}", "Raio do botão de limpar do multi-select."),
    color: color("{color.fg.muted}", "Ícone do botão de limpar do multi-select."),
    hover: {
      background: color("{color.surface.3}", "Fundo do botão de limpar do multi-select sob o ponteiro.")
    }
  },
  chevron: {
    color: color("{color.fg.muted}", "Seta do campo do multi-select.")
  },
  panel: {
    offset: dimension("4px", "Distância entre o campo e o painel do multi-select."),
    maxHeight: dimension("18rem", "Altura máxima do painel do multi-select."),
    radius: dimension("{radius.overlay}", "Raio do painel do multi-select."),
    fontSize: dimension("{text.md}", "Tamanho de fonte do painel do multi-select."),
    background: color("{color.surface.2}", "Fundo do painel do multi-select."),
    color: color("{color.fg.default}", "Texto do painel do multi-select."),
    borderColor: color("{color.line.default}", "Borda do painel do multi-select."),
    shadow: shadow("{shadow.overlay}", "Sombra do painel do multi-select.")
  },
  header: {
    gap: dimension("0.5rem", 'Espaço entre o "selecionar todos" e o filtro no cabeçalho do painel do multi-select.'),
    padding: dimension("0.5rem", "Padding do cabeçalho do painel do multi-select."),
    borderColor: color("{color.line.default}", "Divisor entre o cabeçalho e a lista do multi-select.")
  },
  list: {
    padding: dimension("0.25rem", "Padding da lista de opções do multi-select.")
  },
  option: {
    gap: dimension("0.5rem", "Espaço entre a caixa de marcação e o rótulo da opção do multi-select."),
    radius: dimension("{radius.control}", "Raio da opção do multi-select."),
    paddingX: dimension("0.75rem", "Padding horizontal da opção do multi-select."),
    paddingY: dimension("0.5rem", "Padding vertical da opção do multi-select."),
    hover: {
      background: color("{color.surface.3}", "Fundo da opção do multi-select sob o ponteiro ou ativa pelo teclado.")
    },
    selected: {
      background: color(alpha("{color.primary.default}", 10), "Fundo da opção marcada do multi-select.")
    },
    disabled: {
      opacity: number("{opacity.disabled}", "Opacidade da opção desabilitada do multi-select.")
    }
  },
  checkbox: {
    radius: dimension("0.25rem", "Raio da caixa de marcação do multi-select."),
    background: color("{color.surface.1}", "Fundo da caixa de marcação desmarcada do multi-select."),
    borderColor: color("{color.line.strong}", "Borda da caixa de marcação desmarcada do multi-select."),
    checked: {
      background: color("{color.primary.default}", "Fundo da caixa de marcação marcada do multi-select."),
      color: color("{color.primary.contrast}", "Ícone da caixa de marcação marcada do multi-select."),
      borderColor: color("{color.primary.default}", "Borda da caixa de marcação marcada do multi-select.")
    }
  },
  empty: {
    color: color("{color.fg.muted}", "Texto da mensagem de lista vazia do multi-select.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/paginator.ts
var PAGINATOR_TOKENS = {
  gap: dimension("0.25rem", "Espaço entre os botões do paginador."),
  paddingY: dimension("0.5rem", "Padding vertical do paginador."),
  fontSize: dimension("{text.sm}", "Tamanho de fonte do paginador."),
  color: color("{color.fg.default}", "Texto do paginador."),
  report: {
    color: color("{color.fg.muted}", "Texto do relatório de página do paginador.")
  },
  button: {
    height: dimension("{control.height.lg}", "Altura dos botões de página e de navegação do paginador."),
    radius: dimension("{radius.pill}", "Raio dos botões do paginador."),
    paddingX: dimension("0.5rem", "Padding horizontal dos botões do paginador."),
    fontSize: dimension("{text.sm}", "Tamanho de fonte dos botões do paginador."),
    color: color("{color.fg.default}", "Texto e ícone dos botões do paginador."),
    duration: duration("{duration.default}", "Duração da transição de cor dos botões do paginador."),
    hover: {
      background: color("{color.surface.3}", "Fundo do botão do paginador sob o ponteiro.")
    },
    focus: {
      ringColor: color("{color.focus}", "Anel de foco do botão do paginador.")
    },
    disabled: {
      opacity: number("0.4", "Opacidade do botão de navegação desabilitado do paginador.")
    }
  },
  page: {
    current: {
      background: color(alpha("{color.primary.default}", 10), "Fundo do botão da página atual do paginador."),
      color: color("{color.primary.default}", "Texto do botão da página atual do paginador."),
      fontWeight: fontWeight("500", "Peso da fonte do botão da página atual do paginador.")
    }
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/panel.ts
var PANEL_TOKENS = {
  radius: dimension("{radius.card}", "Raio do painel."),
  fontSize: dimension("{text.md}", "Tamanho de fonte do painel."),
  background: color("{color.surface.1}", "Fundo do painel."),
  color: color("{color.fg.default}", "Texto do painel."),
  borderColor: color("{color.line.default}", "Borda do painel."),
  header: {
    gap: dimension("0.5rem", "Espaço entre o título e os ícones do cabeçalho do painel."),
    paddingX: dimension("1rem", "Padding horizontal do cabeçalho do painel."),
    paddingY: dimension("0.75rem", "Padding vertical do cabeçalho do painel."),
    background: color("{color.surface.1}", "Fundo do cabeçalho do painel."),
    borderColor: color("{color.line.default}", "Divisor abaixo do cabeçalho do painel."),
    hover: {
      background: color("{color.surface.3}", "Fundo do cabeçalho do painel sob o ponteiro, quando o cabeçalho inteiro recolhe o painel.")
    },
    focus: {
      ringColor: color("{color.focus}", "Anel de foco do cabeçalho do painel, quando o cabeçalho inteiro recolhe o painel.")
    }
  },
  title: {
    fontWeight: fontWeight("600", "Peso da fonte do título do painel.")
  },
  icons: {
    gap: dimension("0.25rem", "Espaço entre os ícones do cabeçalho do painel.")
  },
  toggler: {
    radius: dimension("{radius.pill}", "Raio do botão de recolher do painel."),
    color: color("{color.fg.muted}", "Seta do botão de recolher do painel."),
    duration: duration("{duration.default}", "Duração da transição de cor e do giro da seta do botão de recolher do painel."),
    hover: {
      background: color("{color.surface.3}", "Fundo do botão de recolher do painel sob o ponteiro.")
    },
    focus: {
      ringColor: color("{color.focus}", "Anel de foco do botão de recolher do painel.")
    }
  },
  content: {
    padding: dimension("1rem", "Padding do conteúdo do painel.")
  },
  footer: {
    paddingX: dimension("1rem", "Padding horizontal do rodapé do painel."),
    paddingY: dimension("0.75rem", "Padding vertical do rodapé do painel."),
    borderColor: color("{color.line.default}", "Divisor acima do rodapé do painel.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/password.ts
var PASSWORD_TOKENS = {
  background: color("{input.background}", "Fundo do campo de senha."),
  color: color("{input.color}", "Texto digitado no campo de senha."),
  borderColor: color("{input.borderColor}", "Borda do campo de senha."),
  radius: dimension("{input.radius}", "Raio do campo de senha."),
  height: dimension("{input.md.height}", "Altura do campo de senha."),
  paddingX: dimension("{input.md.paddingX}", "Padding horizontal do campo de senha."),
  fontSize: dimension("{input.md.fontSize}", "Tamanho de fonte do campo de senha."),
  duration: duration("{input.duration}", "Duração da transição de cor do campo de senha."),
  placeholder: {
    color: color("{input.placeholder.color}", "Texto de placeholder do campo de senha.")
  },
  focus: {
    borderColor: color("{input.focus.borderColor}", "Borda do campo de senha em foco."),
    ringColor: color("{input.focus.ringColor}", "Anel de foco do campo de senha.")
  },
  invalid: {
    borderColor: color("{input.invalid.borderColor}", "Borda do campo de senha quando o controle está inválido e sujo.")
  },
  disabled: {
    opacity: number("{input.disabled.opacity}", "Opacidade do campo de senha desabilitado.")
  },
  toggle: {
    radius: dimension("{radius.control}", "Raio do lado direito do botão que mostra ou oculta a senha."),
    color: color("{color.fg.muted}", "Ícone do botão que mostra ou oculta a senha."),
    hover: {
      color: color("{color.fg.default}", "Ícone do botão que mostra ou oculta a senha sob o ponteiro.")
    },
    disabled: {
      opacity: number("{opacity.disabled}", "Opacidade do botão que mostra ou oculta a senha no campo desabilitado.")
    }
  },
  meter: {
    height: dimension("0.25rem", "Altura do medidor de força da senha."),
    radius: dimension("{radius.pill}", "Raio do trilho e do preenchimento do medidor de força da senha."),
    background: color("{color.surface.3}", "Fundo do trilho do medidor de força da senha."),
    duration: duration("{duration.default}", "Duração da transição do preenchimento do medidor de força da senha."),
    weak: {
      background: color("{color.danger.default}", "Preenchimento do medidor de força para senha fraca.")
    },
    medium: {
      background: color("{color.warning.default}", "Preenchimento do medidor de força para senha média.")
    },
    strong: {
      background: color("{color.success.default}", "Preenchimento do medidor de força para senha forte.")
    }
  },
  label: {
    color: color("{color.fg.muted}", "Texto do rótulo abaixo do medidor de força da senha."),
    fontSize: dimension("{text.xs}", "Tamanho de fonte do rótulo abaixo do medidor de força da senha.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/pick-list.ts
var PICK_LIST_TOKENS = {
  gap: dimension("0.75rem", "Espaço entre as listas e os botões de transferência do pick-list."),
  fontSize: dimension("{text.md}", "Tamanho de fonte do pick-list."),
  color: color("{color.fg.default}", "Texto do pick-list."),
  list: {
    radius: dimension("{radius.control}", "Raio de cada lista do pick-list."),
    background: color("{color.surface.1}", "Fundo de cada lista do pick-list."),
    borderColor: color("{color.line.default}", "Borda de cada lista do pick-list.")
  },
  header: {
    paddingX: dimension("0.75rem", "Padding horizontal do cabeçalho de lista do pick-list."),
    paddingY: dimension("0.5rem", "Padding vertical do cabeçalho de lista do pick-list."),
    fontWeight: fontWeight("500", "Peso da fonte do cabeçalho de lista do pick-list."),
    background: color("{color.surface.3}", "Fundo do cabeçalho de lista do pick-list."),
    borderColor: color("{color.line.default}", "Divisor abaixo do cabeçalho de lista do pick-list.")
  },
  filter: {
    padding: dimension("0.5rem", "Padding da área do filtro do pick-list."),
    borderColor: color("{color.line.default}", "Divisor abaixo do filtro do pick-list."),
    field: {
      height: dimension("{control.height.sm}", "Altura do campo de filtro do pick-list."),
      radius: dimension("{radius.control}", "Raio do campo de filtro do pick-list."),
      paddingX: dimension("{control.paddingX.sm}", "Padding horizontal do campo de filtro do pick-list."),
      fontSize: dimension("{text.sm}", "Tamanho de fonte do campo de filtro do pick-list."),
      background: color("{color.surface.1}", "Fundo do campo de filtro do pick-list."),
      borderColor: color("{color.line.strong}", "Borda do campo de filtro do pick-list."),
      focus: {
        ringColor: color("{color.focus}", "Anel de foco do campo de filtro do pick-list.")
      }
    }
  },
  items: {
    padding: dimension("0.25rem", "Padding da área de itens de cada lista do pick-list.")
  },
  item: {
    radius: dimension("{radius.control}", "Raio do item do pick-list."),
    paddingX: dimension("0.75rem", "Padding horizontal do item do pick-list."),
    paddingY: dimension("0.5rem", "Padding vertical do item do pick-list."),
    hover: {
      background: color("{color.surface.3}", "Fundo do item do pick-list sob o ponteiro.")
    },
    selected: {
      background: color(alpha("{color.primary.default}", 10), "Fundo do item selecionado do pick-list."),
      color: color("{color.primary.default}", "Texto do item selecionado do pick-list.")
    }
  },
  controls: {
    gap: dimension("0.5rem", "Espaço entre os botões de transferência do pick-list.")
  },
  button: {
    radius: dimension("{radius.control}", "Raio do botão de transferência do pick-list."),
    color: color("{color.fg.default}", "Seta do botão de transferência do pick-list."),
    borderColor: color("{color.line.strong}", "Borda do botão de transferência do pick-list."),
    hover: {
      background: color("{color.surface.3}", "Fundo do botão de transferência do pick-list sob o ponteiro.")
    },
    disabled: {
      opacity: number("0.4", "Opacidade do botão de transferência desabilitado do pick-list.")
    }
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/popover.ts
var POPOVER_TOKENS = {
  offset: dimension("8px", "Distância entre o gatilho e o painel do popover."),
  padding: dimension("0.75rem", "Padding do painel do popover."),
  radius: dimension("{radius.overlay}", "Raio do painel do popover."),
  background: color("{color.surface.2}", "Fundo do painel do popover."),
  color: color("{color.fg.default}", "Texto do painel do popover."),
  borderColor: color("{color.line.default}", "Borda do painel do popover."),
  shadow: shadow("{shadow.overlay}", "Sombra do painel do popover.")
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/progress-bar.ts
var PROGRESS_BAR_TOKENS = {
  height: dimension("1.25rem", "Altura da barra de progresso."),
  track: {
    radius: dimension("{radius.pill}", "Raio do trilho da barra de progresso."),
    background: color("{color.surface.3}", "Fundo do trilho da barra de progresso.")
  },
  value: {
    radius: dimension("{radius.pill}", "Raio da parte preenchida da barra de progresso."),
    background: color("{color.primary.default}", "Fundo da parte preenchida da barra de progresso."),
    color: color("{color.primary.contrast}", "Texto do percentual sobre a parte preenchida da barra de progresso."),
    fontSize: dimension("{text.xs}", "Tamanho de fonte do percentual da barra de progresso."),
    duration: duration("{duration.default}", "Duração da transição de largura da parte preenchida da barra de progresso.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/progress-spinner.ts
var PROGRESS_SPINNER_TOKENS = {
  color: color("{color.primary.default}", "Cor do traço do indicador de carregamento circular.")
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/radio-button.ts
var RADIO_BUTTON_TOKENS = {
  gap: dimension("0.5rem", "Espaço entre o círculo do radio e o rótulo."),
  color: color("{color.fg.default}", "Texto do rótulo do radio."),
  fontSize: dimension("{text.md}", "Tamanho de fonte do rótulo do radio."),
  focus: {
    ringColor: color("{color.focus}", "Cor do anel de foco do círculo do radio.")
  },
  disabled: {
    opacity: number("{opacity.disabled}", "Opacidade do radio desabilitado.")
  },
  box: {
    size: dimension("1.25rem", "Largura e altura do círculo do radio."),
    radius: dimension("{radius.pill}", "Raio do círculo do radio."),
    background: color("{color.surface.1}", "Fundo do círculo do radio desmarcado."),
    borderColor: color("{color.line.strong}", "Borda do círculo do radio desmarcado."),
    duration: duration("{duration.default}", "Duração da transição de cor do círculo do radio."),
    checked: {
      borderColor: color("{color.primary.default}", "Borda do círculo do radio selecionado.")
    },
    invalid: {
      borderColor: color("{color.danger.default}", "Borda do círculo do radio quando o controle está inválido e sujo.")
    }
  },
  dot: {
    size: dimension("0.625rem", "Largura e altura do ponto central do radio selecionado."),
    radius: dimension("{radius.pill}", "Raio do ponto central do radio selecionado."),
    background: color("{color.primary.default}", "Cor do ponto central do radio selecionado.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/select.ts
var SELECT_TOKENS = {
  trigger: {
    height: dimension("{input.md.height}", "Altura do campo do select."),
    gap: dimension("0.5rem", "Espaço entre o valor, o botão de limpar e a seta do select."),
    radius: dimension("{input.radius}", "Raio do campo do select."),
    paddingX: dimension("{input.md.paddingX}", "Padding horizontal do campo do select."),
    fontSize: dimension("{input.md.fontSize}", "Tamanho de fonte do campo do select."),
    background: color("{input.background}", "Fundo do campo do select."),
    color: color("{input.color}", "Texto do valor selecionado no campo do select."),
    borderColor: color("{input.borderColor}", "Borda do campo do select."),
    duration: duration("{input.duration}", "Duração da transição de cor do campo do select."),
    focus: {
      borderColor: color("{input.focus.borderColor}", "Borda do campo do select em foco."),
      ringColor: color("{input.focus.ringColor}", "Anel de foco do campo do select.")
    },
    invalid: {
      borderColor: color("{input.invalid.borderColor}", "Borda do campo do select quando o controle está inválido e sujo.")
    },
    disabled: {
      opacity: number("{input.disabled.opacity}", "Opacidade do campo do select desabilitado.")
    }
  },
  placeholder: {
    color: color("{input.placeholder.color}", "Texto do placeholder do select.")
  },
  clear: {
    radius: dimension("{radius.pill}", "Raio do botão de limpar do select."),
    color: color("{color.fg.muted}", "Ícone do botão de limpar do select."),
    hover: {
      background: color("{color.surface.3}", "Fundo do botão de limpar do select sob o ponteiro.")
    }
  },
  chevron: {
    color: color("{color.fg.muted}", "Seta do campo do select.")
  },
  panel: {
    offset: dimension("4px", "Distância entre o campo e o painel do select."),
    maxHeight: dimension("18rem", "Altura máxima do painel do select."),
    radius: dimension("{radius.overlay}", "Raio do painel do select."),
    fontSize: dimension("{text.md}", "Tamanho de fonte do painel do select."),
    background: color("{color.surface.2}", "Fundo do painel do select."),
    color: color("{color.fg.default}", "Texto do painel do select."),
    borderColor: color("{color.line.default}", "Borda do painel do select."),
    shadow: shadow("{shadow.overlay}", "Sombra do painel do select.")
  },
  filter: {
    padding: dimension("0.5rem", "Padding da área do filtro no painel do select."),
    borderColor: color("{color.line.default}", "Divisor entre o filtro e a lista do select.")
  },
  list: {
    padding: dimension("0.25rem", "Padding da lista de opções do select.")
  },
  option: {
    radius: dimension("{radius.control}", "Raio da opção do select."),
    paddingX: dimension("0.75rem", "Padding horizontal da opção do select."),
    paddingY: dimension("0.5rem", "Padding vertical da opção do select."),
    hover: {
      background: color("{color.surface.3}", "Fundo da opção do select sob o ponteiro ou ativa pelo teclado.")
    },
    selected: {
      background: color(alpha("{color.primary.default}", 10), "Fundo da opção selecionada do select."),
      color: color("{color.primary.default}", "Texto da opção selecionada do select.")
    },
    disabled: {
      opacity: number("{opacity.disabled}", "Opacidade da opção desabilitada do select.")
    }
  },
  empty: {
    color: color("{color.fg.muted}", "Texto da mensagem de lista vazia do select.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/select-button.ts
var size2 = (control, label, text) => ({
  height: dimension(`calc({control.height.${control}} - 0.5rem)`, `Altura da opção do grupo de botões de seleção ${label}.`),
  paddingX: dimension("{control.paddingX.md}", `Padding horizontal da opção do grupo de botões de seleção ${label}.`),
  fontSize: dimension(`{text.${text}}`, `Tamanho de fonte da opção do grupo de botões de seleção ${label}.`)
});
var SELECT_BUTTON_TOKENS = {
  background: color("{color.surface.3}", "Fundo do grupo de botões de seleção."),
  radius: dimension("{radius.control}", "Raio do grupo de botões de seleção."),
  padding: dimension("0.25rem", "Padding do grupo de botões de seleção, em volta das opções."),
  gap: dimension("0.25rem", "Espaço entre as opções do grupo de botões de seleção."),
  sm: size2("sm", "pequeno", "sm"),
  md: size2("md", "padrão", "md"),
  lg: size2("lg", "grande", "lg"),
  option: {
    color: color("{color.fg.muted}", "Texto e ícone da opção não selecionada."),
    radius: dimension("{radius.control}", "Raio da opção do grupo de botões de seleção."),
    gap: dimension("0.5rem", "Espaço entre o ícone e o rótulo da opção."),
    fontWeight: fontWeight("500", "Peso da fonte da opção do grupo de botões de seleção."),
    duration: duration("{duration.default}", "Duração da transição de cor da opção."),
    hover: {
      color: color("{color.fg.default}", "Texto e ícone da opção não selecionada sob o ponteiro.")
    },
    selected: {
      background: color("{color.surface.1}", "Fundo da opção selecionada."),
      color: color("{color.fg.default}", "Texto e ícone da opção selecionada."),
      shadow: shadow("{shadow.card}", "Sombra da opção selecionada.")
    },
    focus: {
      ringColor: color("{color.focus}", "Cor do anel de foco da opção.")
    },
    disabled: {
      opacity: number("{opacity.disabled}", "Opacidade da opção desabilitada.")
    }
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/skeleton.ts
var SKELETON_TOKENS = {
  background: color("{color.surface.3}", "Fundo do skeleton."),
  radius: dimension("{radius.control}", "Raio do skeleton retangular."),
  circle: {
    radius: dimension("{radius.pill}", 'Raio do skeleton circular (`shape="circle"`).')
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/splitter.ts
var SPLITTER_TOKENS = {
  radius: dimension("{radius.control}", "Raio do divisor redimensionável."),
  fontSize: dimension("{text.md}", "Tamanho de fonte do divisor redimensionável."),
  background: color("{color.surface.1}", "Fundo dos painéis do divisor redimensionável."),
  color: color("{color.fg.default}", "Texto do divisor redimensionável."),
  borderColor: color("{color.line.default}", "Borda do divisor redimensionável."),
  gutter: {
    size: dimension("0.25rem", "Espessura da barra de arrasto entre os painéis do divisor."),
    background: color("{color.line.default}", "Cor da barra de arrasto do divisor."),
    duration: duration("{duration.default}", "Duração da transição de cor da barra de arrasto do divisor."),
    hover: {
      background: color("{color.primary.default}", "Cor da barra de arrasto do divisor sob o ponteiro.")
    },
    focus: {
      background: color("{color.primary.default}", "Cor da barra de arrasto do divisor em foco.")
    }
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/tabs.ts
var TABS_TOKENS = {
  color: color("{color.fg.default}", "Texto das abas e dos seus painéis."),
  list: {
    borderColor: color("{color.line.default}", "Linha abaixo da lista de abas.")
  },
  tab: {
    gap: dimension("0.5rem", "Espaço entre o ícone e o rótulo da aba."),
    paddingX: dimension("1rem", "Padding horizontal da aba."),
    paddingY: dimension("0.75rem", "Padding vertical da aba."),
    fontSize: dimension("{text.md}", "Tamanho de fonte da aba."),
    fontWeight: fontWeight("500", "Peso da fonte da aba."),
    color: color("{color.fg.muted}", "Texto da aba inativa."),
    borderColor: color("transparent", "Linha sob a aba inativa."),
    duration: duration("{duration.default}", "Duração da transição de cor da aba."),
    hover: {
      color: color("{color.fg.default}", "Texto da aba inativa sob o ponteiro.")
    },
    active: {
      color: color("{color.primary.default}", "Texto da aba ativa."),
      borderColor: color("{color.primary.default}", "Linha sob a aba ativa.")
    },
    focus: {
      ringColor: color("{color.focus}", "Anel de foco da aba.")
    },
    disabled: {
      opacity: number("{opacity.disabled}", "Opacidade da aba desabilitada.")
    }
  },
  panels: {
    padding: dimension("1rem", "Espaço entre a lista de abas e o conteúdo do painel.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/tag.ts
var TONE3 = {
  primary: { background: "{color.primary.default}", color: "{color.primary.contrast}" },
  secondary: { background: "{color.surface.3}", color: "{color.fg.default}" },
  danger: { background: "{color.danger.default}", color: "{color.danger.contrast}" },
  success: { background: "{color.success.default}", color: "{color.success.contrast}" },
  warning: { background: "{color.warning.default}", color: "{color.warning.contrast}" }
};
var TAG_TOKENS = {
  gap: dimension("0.25rem", "Espaço entre o ícone e o texto da tag."),
  paddingX: dimension("0.5rem", "Padding horizontal da tag."),
  paddingY: dimension("0.125rem", "Padding vertical da tag."),
  radius: dimension("{radius.control}", "Raio da tag."),
  rounded: {
    radius: dimension("{radius.pill}", "Raio da tag arredondada (`rounded`).")
  },
  fontSize: dimension("{text.xs}", "Tamanho de fonte da tag."),
  fontWeight: fontWeight("500", "Peso da fonte da tag."),
  ...bySeverity((name, label) => ({
    background: color(TONE3[name].background, `Fundo da tag ${label}.`),
    color: color(TONE3[name].color, `Texto e ícone da tag ${label}.`)
  }))
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/timeline.ts
var TIMELINE_TOKENS = {
  color: color("{color.fg.default}", "Texto da linha do tempo."),
  marker: {
    radius: dimension("{radius.pill}", "Raio do marcador padrão da linha do tempo."),
    background: color("{color.surface.1}", "Fundo do marcador padrão da linha do tempo."),
    borderColor: color("{color.primary.default}", "Borda do marcador padrão da linha do tempo.")
  },
  connector: {
    background: color("{color.line.default}", "Linha que liga os marcadores da linha do tempo.")
  },
  content: {
    paddingX: dimension("1rem", "Espaço entre a linha e o conteúdo (ou o lado oposto) na linha do tempo vertical."),
    paddingY: dimension("1rem", "Espaço abaixo do conteúdo de cada evento na linha do tempo vertical.")
  },
  horizontal: {
    content: {
      paddingX: dimension("0.5rem", "Padding horizontal do conteúdo de cada evento na linha do tempo horizontal."),
      paddingY: dimension("0.5rem", "Espaço entre a linha e o conteúdo (ou o lado oposto) na linha do tempo horizontal.")
    }
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/toast.ts
var TONE4 = {
  primary: {
    borderColor: alpha("{color.primary.default}", 40),
    background: "{color.primary.default}",
    color: "{color.primary.contrast}",
    actionBorderColor: alpha("{color.primary.default}", 50),
    actionHover: alpha("{color.primary.default}", 15)
  },
  secondary: {
    borderColor: "{color.line.strong}",
    background: "{color.fg.muted}",
    color: "{color.surface.1}",
    actionBorderColor: "{color.line.strong}",
    actionHover: alpha("{color.fg.muted}", 15)
  },
  danger: {
    borderColor: alpha("{color.danger.default}", 40),
    background: "{color.danger.default}",
    color: "{color.danger.contrast}",
    actionBorderColor: alpha("{color.danger.default}", 50),
    actionHover: alpha("{color.danger.default}", 15)
  },
  success: {
    borderColor: alpha("{color.success.default}", 40),
    background: "{color.success.default}",
    color: "{color.success.contrast}",
    actionBorderColor: alpha("{color.success.default}", 50),
    actionHover: alpha("{color.success.default}", 15)
  },
  warning: {
    borderColor: alpha("{color.warning.default}", 50),
    background: "{color.warning.default}",
    color: "{color.warning.contrast}",
    actionBorderColor: alpha("{color.warning.default}", 60),
    actionHover: alpha("{color.warning.default}", 15)
  }
};
var tinted = (reference, percent) => `color-mix(in srgb, ${reference} ${percent}%, {color.surface.2})`;
var TOAST_TOKENS = {
  width: dimension("24rem", "Largura da pilha de toasts."),
  maxWidth: dimension("95vw", "Largura máxima da pilha de toasts."),
  zIndex: number("2000", "Ordem de empilhamento da pilha de toasts dentro da camada superior."),
  focus: {
    ringColor: color("{color.focus}", "Anel de foco dos botões de ação e de fechar do toast.")
  },
  slot: {
    padding: dimension("0.5rem", "Espaço entre um toast e o seguinte na pilha.")
  },
  card: {
    gap: dimension("0.75rem", "Espaço entre o ícone, o texto e o botão fechar do toast."),
    radius: dimension("{radius.overlay}", "Raio do toast."),
    paddingX: dimension("0.75rem", "Padding do toast no lado do botão fechar."),
    paddingY: dimension("0.75rem", "Padding vertical do toast."),
    color: color("{color.fg.default}", "Texto do título do toast e do detalhe sem título."),
    shadow: shadow("0 12px 32px -8px rgb(0 0 0 / 0.28), 0 2px 8px rgb(0 0 0 / 0.08)", "Sombra do toast."),
    start: {
      paddingX: dimension("0.875rem", "Padding do toast no lado do ícone.")
    }
  },
  icon: {
    size: dimension("30px", "Largura e altura do círculo do ícone e da área do indicador de carregamento do toast."),
    radius: dimension("{radius.pill}", "Raio do círculo do ícone do toast."),
    fontSize: dimension("14px", "Tamanho do ícone próprio (`icon`) do toast.")
  },
  spinner: {
    size: dimension("22px", "Largura e altura do indicador de carregamento do toast."),
    color: color("{color.fg.muted}", "Cor do indicador de carregamento do toast.")
  },
  summary: {
    gap: dimension("0.5rem", "Espaço entre o título e o contador do toast."),
    fontSize: dimension("{text.md}", "Tamanho de fonte do título do toast."),
    fontWeight: fontWeight("600", "Peso da fonte do título do toast.")
  },
  detail: {
    fontSize: dimension("{text.sm}", "Tamanho de fonte do detalhe do toast."),
    color: color("{color.fg.muted}", "Texto do detalhe do toast abaixo do título.")
  },
  count: {
    radius: dimension("{radius.pill}", "Raio do contador de mensagens repetidas do toast."),
    paddingX: dimension("7px", "Padding horizontal do contador de mensagens repetidas do toast."),
    fontSize: dimension("11px", "Tamanho de fonte do contador de mensagens repetidas do toast."),
    fontWeight: fontWeight("500", "Peso da fonte do contador de mensagens repetidas do toast."),
    lineHeight: dimension("18px", "Altura de linha do contador de mensagens repetidas do toast.")
  },
  action: {
    radius: dimension("{radius.control}", "Raio do botão de ação do toast."),
    paddingX: dimension("0.625rem", "Padding horizontal do botão de ação do toast."),
    paddingY: dimension("0.125rem", "Padding vertical do botão de ação do toast."),
    fontSize: dimension("{text.sm}", "Tamanho de fonte do botão de ação do toast."),
    fontWeight: fontWeight("600", "Peso da fonte do botão de ação do toast."),
    color: color("{color.fg.default}", "Texto do botão de ação do toast."),
    duration: duration("{duration.default}", "Duração da transição de cor do botão de ação do toast.")
  },
  close: {
    size: dimension("26px", "Largura e altura do botão fechar do toast."),
    radius: dimension("{radius.pill}", "Raio do botão fechar do toast."),
    color: color("{color.fg.muted}", "Ícone do botão fechar do toast."),
    duration: duration("{duration.default}", "Duração da transição de cor do botão fechar do toast."),
    hover: {
      background: color(alpha("{color.fg.default}", 10), "Fundo do botão fechar do toast sob o ponteiro."),
      color: color("{color.fg.default}", "Ícone do botão fechar do toast sob o ponteiro.")
    }
  },
  ...bySeverity((name, label) => ({
    background: color(tinted(TONE4[name].background, name === "warning" ? 9 : 7), `Fundo do toast ${label}: a superfície com uma tinta leve da severidade.`),
    borderColor: color(TONE4[name].borderColor, `Borda do toast ${label}.`),
    solid: {
      background: color(TONE4[name].background, `Fundo do círculo do ícone, do contador e da barra de progresso do toast ${label}.`),
      color: color(TONE4[name].color, `Ícone e texto do contador do toast ${label}.`)
    },
    action: {
      borderColor: color(TONE4[name].actionBorderColor, `Borda do botão de ação do toast ${label}.`),
      hover: {
        background: color(TONE4[name].actionHover, `Fundo do botão de ação do toast ${label} sob o ponteiro.`)
      }
    }
  }))
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/toggle-switch.ts
var TOGGLE_SWITCH_TOKENS = {
  width: dimension("2.75rem", "Largura do trilho do interruptor."),
  height: dimension("1.5rem", "Altura do trilho do interruptor."),
  radius: dimension("{radius.pill}", "Raio do trilho do interruptor."),
  background: color("{color.line.strong}", "Fundo do trilho do interruptor desligado."),
  borderColor: color("transparent", "Borda do trilho do interruptor."),
  duration: duration("{duration.default}", "Duração da transição do trilho e do pino do interruptor."),
  checked: {
    background: color("{color.primary.default}", "Fundo do trilho do interruptor ligado.")
  },
  focus: {
    ringColor: color("{color.focus}", "Cor do anel de foco do interruptor.")
  },
  invalid: {
    borderColor: color("{color.danger.default}", "Borda do trilho do interruptor quando o controle está inválido e sujo.")
  },
  disabled: {
    opacity: number("{opacity.disabled}", "Opacidade do interruptor desabilitado.")
  },
  thumb: {
    size: dimension("1.25rem", "Largura e altura do pino do interruptor."),
    radius: dimension("{radius.pill}", "Raio do pino do interruptor."),
    background: color("{color.surface.1}", "Fundo do pino do interruptor."),
    shadow: shadow("{shadow.card}", "Sombra do pino do interruptor.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/toolbar.ts
var TOOLBAR_TOKENS = {
  gap: dimension("0.5rem", "Espaço entre os itens da barra de ferramentas."),
  radius: dimension("{radius.control}", "Raio da barra de ferramentas."),
  padding: dimension("0.75rem", "Padding da barra de ferramentas."),
  background: color("{color.surface.1}", "Fundo da barra de ferramentas."),
  color: color("{color.fg.default}", "Texto da barra de ferramentas."),
  borderColor: color("{color.line.default}", "Borda da barra de ferramentas.")
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/tooltip.ts
var SEVERITY = {
  primary: { background: "{color.primary.default}", color: "{color.primary.contrast}", borderColor: "transparent" },
  secondary: { background: "{color.surface.3}", color: "{color.fg.default}", borderColor: "{color.line.strong}" },
  danger: { background: "{color.danger.default}", color: "{color.danger.contrast}", borderColor: "transparent" },
  success: { background: "{color.success.hover}", color: "{color.success.contrast}", borderColor: "transparent" },
  warning: { background: "{color.warning.default}", color: "{color.warning.contrast}", borderColor: "transparent" }
};
var TOOLTIP_TOKENS = {
  maxWidth: dimension("min(280px, calc(100vw - 16px))", "Largura máxima do tooltip."),
  radius: dimension("{radius.control}", "Raio do tooltip."),
  paddingX: dimension("0.625rem", "Padding horizontal do tooltip só com texto."),
  paddingY: dimension("0.375rem", "Padding vertical do tooltip só com texto."),
  fontSize: dimension("{text.sm}", "Tamanho de fonte do tooltip."),
  shadow: shadow("{shadow.overlay}", "Sombra do tooltip."),
  gap: dimension("0.625rem", "Espaço entre o texto e o atalho de teclado do tooltip."),
  rich: {
    paddingX: dimension("0.75rem", "Padding horizontal do tooltip com título ou conteúdo livre."),
    paddingY: dimension("0.5rem", "Padding vertical do tooltip com título ou conteúdo livre.")
  },
  title: {
    fontWeight: fontWeight("600", "Peso da fonte do título do tooltip.")
  },
  shortcut: {
    gap: dimension("3px", "Espaço entre as teclas do atalho no tooltip.")
  },
  key: {
    radius: dimension("0.25rem", "Raio da tecla de atalho no tooltip."),
    paddingX: dimension("5px", "Padding horizontal da tecla de atalho no tooltip."),
    fontSize: dimension("11px", "Tamanho de fonte da tecla de atalho no tooltip."),
    lineHeight: dimension("18px", "Altura de linha da tecla de atalho no tooltip.")
  },
  dark: {
    background: color("{color.fg.default}", "Fundo do tooltip escuro."),
    color: color("{color.surface.1}", "Texto do tooltip escuro."),
    borderColor: color("transparent", "Borda do tooltip escuro."),
    description: {
      color: color(alpha("{color.surface.1}", 75), "Texto de descrição (abaixo do título) do tooltip escuro.")
    },
    key: {
      background: color(alpha("{color.surface.1}", 15), "Fundo da tecla de atalho no tooltip escuro.")
    }
  },
  light: {
    background: color("{color.surface.2}", "Fundo do tooltip claro."),
    color: color("{color.fg.default}", "Texto do tooltip claro."),
    borderColor: color("{color.line.strong}", "Borda do tooltip claro."),
    description: {
      color: color("{color.fg.muted}", "Texto de descrição (abaixo do título) do tooltip claro.")
    },
    key: {
      background: color("{color.surface.3}", "Fundo da tecla de atalho no tooltip claro.")
    }
  },
  severity: {
    key: {
      background: color("rgb(0 0 0 / 0.15)", "Fundo da tecla de atalho nos tooltips com severidade.")
    }
  },
  ...bySeverity((name, label) => ({
    background: color(SEVERITY[name].background, `Fundo do tooltip ${label}.`),
    color: color(SEVERITY[name].color, `Texto do tooltip ${label}.`),
    borderColor: color(SEVERITY[name].borderColor, `Borda do tooltip ${label}.`)
  }))
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/tree.ts
var TREE_TOKENS = {
  radius: dimension("{radius.control}", "Raio da árvore."),
  padding: dimension("0.5rem", "Padding da árvore."),
  fontSize: dimension("{text.md}", "Tamanho de fonte da árvore."),
  background: color("{color.surface.1}", "Fundo da árvore."),
  color: color("{color.fg.default}", "Texto da árvore."),
  borderColor: color("{color.line.default}", "Borda da árvore."),
  loading: {
    background: color(alpha("{color.surface.1}", 70), "Véu sobre a árvore em carregamento."),
    icon: {
      fontSize: dimension("{text.xl}", "Tamanho do ícone de carregamento da árvore.")
    }
  },
  header: {
    margin: dimension("0.5rem", "Espaço abaixo do cabeçalho da árvore.")
  },
  footer: {
    margin: dimension("0.5rem", "Espaço acima do rodapé da árvore.")
  },
  filter: {
    margin: dimension("0.5rem", "Espaço abaixo do filtro da árvore."),
    field: {
      height: dimension("{control.height.sm}", "Altura do campo de filtro da árvore."),
      radius: dimension("{radius.control}", "Raio do campo de filtro da árvore."),
      paddingX: dimension("{control.paddingX.sm}", "Padding horizontal do campo de filtro da árvore."),
      fontSize: dimension("{text.sm}", "Tamanho de fonte do campo de filtro da árvore."),
      background: color("{color.surface.1}", "Fundo do campo de filtro da árvore."),
      borderColor: color("{color.line.strong}", "Borda do campo de filtro da árvore."),
      focus: {
        ringColor: color("{color.focus}", "Anel de foco do campo de filtro da árvore.")
      }
    }
  },
  node: {
    gap: dimension("0.25rem", "Espaço entre o botão de expandir, a caixa de marcação, o ícone e o rótulo do nó da árvore."),
    radius: dimension("{radius.control}", "Raio do nó da árvore."),
    paddingX: dimension("0.5rem", "Padding à direita do nó da árvore (e horizontal da mensagem de árvore vazia)."),
    paddingY: dimension("0.25rem", "Padding vertical do nó da árvore."),
    duration: duration("{duration.default}", "Duração da transição de cor do nó da árvore."),
    focus: {
      ringColor: color("{color.focus}", "Anel de foco do nó da árvore.")
    },
    hover: {
      background: color("{color.surface.3}", "Fundo do nó da árvore sob o ponteiro.")
    },
    selected: {
      background: color(alpha("{color.primary.default}", 10), "Fundo do nó selecionado da árvore."),
      color: color("{color.primary.default}", "Texto do nó selecionado da árvore.")
    },
    drop: {
      ringColor: color("{color.primary.default}", "Anel do nó da árvore que vai receber o nó arrastado como filho.")
    }
  },
  dropIndicator: {
    background: color("{color.primary.default}", "Linha que mostra onde o nó arrastado será solto, acima ou abaixo de um nó da árvore.")
  },
  toggler: {
    radius: dimension("{radius.pill}", "Raio do botão de expandir da árvore."),
    color: color("{color.fg.muted}", "Seta do botão de expandir da árvore."),
    duration: duration("{duration.default}", "Duração do giro da seta do botão de expandir da árvore."),
    hover: {
      background: color("{color.surface.3}", "Fundo do botão de expandir da árvore sob o ponteiro.")
    }
  },
  checkbox: {
    radius: dimension("0.25rem", "Raio da caixa de marcação da árvore."),
    background: color("{color.surface.1}", "Fundo da caixa de marcação desmarcada da árvore."),
    borderColor: color("{color.line.strong}", "Borda da caixa de marcação desmarcada da árvore."),
    checked: {
      background: color("{color.primary.default}", "Fundo da caixa de marcação marcada da árvore."),
      color: color("{color.primary.contrast}", "Ícone da caixa de marcação marcada da árvore."),
      borderColor: color("{color.primary.default}", "Borda da caixa de marcação marcada da árvore.")
    },
    partial: {
      background: color(alpha("{color.primary.default}", 20), "Fundo da caixa de marcação parcialmente marcada da árvore."),
      color: color("{color.primary.default}", "Ícone da caixa de marcação parcialmente marcada da árvore."),
      borderColor: color("{color.primary.default}", "Borda da caixa de marcação parcialmente marcada da árvore.")
    }
  },
  empty: {
    color: color("{color.fg.muted}", "Texto da mensagem de árvore vazia.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/tree-select.ts
var TREE_SELECT_TOKENS = {
  trigger: {
    height: dimension("{input.md.height}", "Altura do campo do tree-select."),
    gap: dimension("0.5rem", "Espaço entre o valor, o botão de limpar e a seta do tree-select."),
    radius: dimension("{input.radius}", "Raio do campo do tree-select."),
    paddingX: dimension("{input.md.paddingX}", "Padding horizontal do campo do tree-select."),
    fontSize: dimension("{input.md.fontSize}", "Tamanho de fonte do campo do tree-select."),
    background: color("{input.background}", "Fundo do campo do tree-select."),
    color: color("{input.color}", "Texto dos nós selecionados no campo do tree-select."),
    borderColor: color("{input.borderColor}", "Borda do campo do tree-select."),
    duration: duration("{input.duration}", "Duração da transição de cor do campo do tree-select."),
    focus: {
      borderColor: color("{input.focus.borderColor}", "Borda do campo e do filtro do tree-select em foco."),
      ringColor: color("{input.focus.ringColor}", "Anel de foco do campo e do filtro do tree-select.")
    },
    invalid: {
      borderColor: color("{input.invalid.borderColor}", "Borda do campo do tree-select quando o controle está inválido e sujo.")
    },
    disabled: {
      opacity: number("{input.disabled.opacity}", "Opacidade do campo do tree-select desabilitado.")
    }
  },
  placeholder: {
    color: color("{input.placeholder.color}", "Texto do placeholder do tree-select.")
  },
  clear: {
    radius: dimension("{radius.pill}", "Raio do botão de limpar do tree-select."),
    color: color("{color.fg.muted}", "Ícone do botão de limpar do tree-select."),
    hover: {
      background: color("{color.surface.3}", "Fundo do botão de limpar do tree-select sob o ponteiro.")
    }
  },
  chevron: {
    color: color("{color.fg.muted}", "Seta do campo do tree-select.")
  },
  panel: {
    offset: dimension("4px", "Distância entre o campo e o painel do tree-select."),
    maxHeight: dimension("20rem", "Altura máxima do painel do tree-select."),
    padding: dimension("0.25rem", "Padding do painel do tree-select."),
    radius: dimension("{radius.overlay}", "Raio do painel do tree-select."),
    fontSize: dimension("{text.md}", "Tamanho de fonte do painel do tree-select."),
    background: color("{color.surface.2}", "Fundo do painel do tree-select."),
    color: color("{color.fg.default}", "Texto do painel do tree-select."),
    borderColor: color("{color.line.default}", "Borda do painel do tree-select."),
    shadow: shadow("{shadow.overlay}", "Sombra do painel do tree-select.")
  },
  filter: {
    padding: dimension("0.25rem", "Padding da área do filtro no painel do tree-select."),
    field: {
      height: dimension("{control.height.sm}", "Altura do campo de filtro do tree-select."),
      radius: dimension("{radius.control}", "Raio do campo de filtro do tree-select."),
      paddingX: dimension("{input.paddingX.sm}", "Padding horizontal do campo de filtro do tree-select."),
      fontSize: dimension("{text.sm}", "Tamanho de fonte do campo de filtro do tree-select."),
      background: color("{color.surface.1}", "Fundo do campo de filtro do tree-select."),
      borderColor: color("{color.line.strong}", "Borda do campo de filtro do tree-select.")
    }
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/tree-table.ts
var TREE_TABLE_TOKENS = {
  radius: dimension("{radius.control}", "Raio da tabela em árvore."),
  fontSize: dimension("{text.md}", "Tamanho de fonte da tabela em árvore."),
  background: color("{color.surface.1}", "Fundo da tabela em árvore."),
  color: color("{color.fg.default}", "Texto da tabela em árvore."),
  borderColor: color("{color.line.default}", "Borda da tabela em árvore."),
  caption: {
    paddingX: dimension("1rem", "Padding horizontal do título (caption) da tabela em árvore."),
    paddingY: dimension("0.75rem", "Padding vertical do título (caption) da tabela em árvore."),
    borderColor: color("{color.line.default}", "Divisor abaixo do título (caption) da tabela em árvore.")
  },
  header: {
    paddingX: dimension("1rem", "Padding horizontal da célula de cabeçalho da tabela em árvore."),
    paddingY: dimension("0.75rem", "Padding vertical da célula de cabeçalho da tabela em árvore."),
    fontWeight: fontWeight("600", "Peso da fonte do cabeçalho da tabela em árvore."),
    background: color("{color.surface.1}", "Fundo do cabeçalho da tabela em árvore."),
    borderColor: color("{color.line.default}", "Divisor abaixo do cabeçalho da tabela em árvore."),
    sorted: {
      color: color("{color.primary.default}", "Texto do cabeçalho da coluna ordenada da tabela em árvore.")
    }
  },
  sortIcon: {
    color: color("{color.fg.muted}", "Setas do ícone de ordenação da tabela em árvore."),
    active: {
      stroke: color("{color.primary.default}", "Seta do sentido de ordenação em uso na tabela em árvore.")
    }
  },
  cell: {
    paddingX: dimension("1rem", "Padding horizontal da célula da tabela em árvore."),
    paddingY: dimension("0.75rem", "Padding vertical da célula da tabela em árvore."),
    borderColor: color("{color.line.default}", "Divisor abaixo de cada linha da tabela em árvore.")
  },
  row: {
    duration: duration("{duration.default}", "Duração da transição de cor da linha da tabela em árvore."),
    hover: {
      background: color("{color.surface.3}", "Fundo da linha da tabela em árvore sob o ponteiro.")
    },
    selected: {
      background: color(alpha("{color.primary.default}", 10), "Fundo da linha selecionada da tabela em árvore.")
    }
  },
  toggler: {
    radius: dimension("{radius.pill}", "Raio do botão de expandir da tabela em árvore."),
    color: color("{color.fg.muted}", "Seta do botão de expandir da tabela em árvore."),
    duration: duration("{duration.default}", "Duração da transição de cor e do giro da seta do botão de expandir da tabela em árvore."),
    hover: {
      background: color("{color.surface.3}", "Fundo do botão de expandir da tabela em árvore sob o ponteiro.")
    },
    focus: {
      ringColor: color("{color.focus}", "Anel de foco do botão de expandir da tabela em árvore.")
    }
  },
  checkbox: {
    radius: dimension("0.25rem", "Raio da caixa de marcação da tabela em árvore."),
    duration: duration("{duration.default}", "Duração da transição de cor da caixa de marcação da tabela em árvore."),
    background: color("{color.surface.1}", "Fundo da caixa de marcação desmarcada da tabela em árvore."),
    borderColor: color("{color.line.strong}", "Borda da caixa de marcação desmarcada da tabela em árvore."),
    focus: {
      ringColor: color("{color.focus}", "Anel de foco da caixa de marcação da tabela em árvore.")
    },
    checked: {
      background: color("{color.primary.default}", "Fundo da caixa de marcação marcada ou parcial da tabela em árvore."),
      color: color("{color.primary.contrast}", "Ícone da caixa de marcação marcada ou parcial da tabela em árvore."),
      borderColor: color("{color.primary.default}", "Borda da caixa de marcação marcada ou parcial da tabela em árvore.")
    }
  },
  empty: {
    color: color("{color.fg.muted}", "Texto da mensagem de tabela em árvore vazia.")
  },
  loading: {
    background: color(alpha("{color.surface.1}", 60), "Véu sobre a tabela em árvore em carregamento."),
    color: color("{color.primary.default}", "Indicador de carregamento da tabela em árvore.")
  },
  paginator: {
    borderColor: color("{color.line.default}", "Divisor acima do paginador da tabela em árvore.")
  },
  summary: {
    paddingX: dimension("1rem", "Padding horizontal do resumo da tabela em árvore."),
    paddingY: dimension("0.75rem", "Padding vertical do resumo da tabela em árvore."),
    borderColor: color("{color.line.default}", "Divisor acima do resumo da tabela em árvore.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/index.ts
var SMZ_COMPONENT_TOKENS = {
  accordion: ACCORDION_TOKENS,
  autoComplete: AUTO_COMPLETE_TOKENS,
  badge: BADGE_TOKENS,
  blockUi: BLOCK_UI_TOKENS,
  button: BUTTON_TOKENS,
  card: CARD_TOKENS,
  checkbox: CHECKBOX_TOKENS,
  colorPicker: COLOR_PICKER_TOKENS,
  dataView: DATA_VIEW_TOKENS,
  datePicker: DATE_PICKER_TOKENS,
  dialog: DIALOG_TOKENS,
  divider: DIVIDER_TOKENS,
  drawer: DRAWER_TOKENS,
  fileUpload: FILE_UPLOAD_TOKENS,
  floatLabel: FLOAT_LABEL_TOKENS,
  iconField: ICON_FIELD_TOKENS,
  input: INPUT_TOKENS,
  inputMask: INPUT_MASK_TOKENS,
  inputNumber: INPUT_NUMBER_TOKENS,
  listbox: LISTBOX_TOKENS,
  menu: MENU_TOKENS,
  message: MESSAGE_TOKENS,
  multiSelect: MULTI_SELECT_TOKENS,
  paginator: PAGINATOR_TOKENS,
  panel: PANEL_TOKENS,
  password: PASSWORD_TOKENS,
  pickList: PICK_LIST_TOKENS,
  popover: POPOVER_TOKENS,
  progressBar: PROGRESS_BAR_TOKENS,
  progressSpinner: PROGRESS_SPINNER_TOKENS,
  radioButton: RADIO_BUTTON_TOKENS,
  select: SELECT_TOKENS,
  selectButton: SELECT_BUTTON_TOKENS,
  skeleton: SKELETON_TOKENS,
  splitter: SPLITTER_TOKENS,
  tabs: TABS_TOKENS,
  tag: TAG_TOKENS,
  timeline: TIMELINE_TOKENS,
  toast: TOAST_TOKENS,
  toggleSwitch: TOGGLE_SWITCH_TOKENS,
  toolbar: TOOLBAR_TOKENS,
  tooltip: TOOLTIP_TOKENS,
  tree: TREE_TOKENS,
  treeSelect: TREE_SELECT_TOKENS,
  treeTable: TREE_TABLE_TOKENS
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/primitive.ts
var SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
var palette = (name, hex) => Object.fromEntries(SHADES.map((shade, index) => [String(shade), token("color", `#${hex[index]}`, `${name} ${shade}`)]));
var SMZ_PRIMITIVE_TOKENS = {
  white: token("color", "#ffffff", "Branco"),
  black: token("color", "#000000", "Preto"),
  slate: palette("Slate", ["f8fafc", "f1f5f9", "e2e8f0", "cbd5e1", "94a3b8", "64748b", "475569", "334155", "1e293b", "0f172a", "020617"]),
  gray: palette("Gray", ["f9fafb", "f3f4f6", "e5e7eb", "d1d5db", "9ca3af", "6b7280", "4b5563", "374151", "1f2937", "111827", "030712"]),
  blue: palette("Blue", ["eff6ff", "dbeafe", "bfdbfe", "93c5fd", "60a5fa", "3b82f6", "2563eb", "1d4ed8", "1e40af", "1e3a8a", "172554"]),
  red: palette("Red", ["fef2f2", "fee2e2", "fecaca", "fca5a5", "f87171", "ef4444", "dc2626", "b91c1c", "991b1b", "7f1d1d", "450a0a"]),
  green: palette("Green", ["f0fdf4", "dcfce7", "bbf7d0", "86efac", "4ade80", "22c55e", "16a34a", "15803d", "166534", "14532d", "052e16"]),
  amber: palette("Amber", ["fffbeb", "fef3c7", "fde68a", "fcd34d", "fbbf24", "f59e0b", "d97706", "b45309", "92400e", "78350f", "451a03"])
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/semantic.ts
var color2 = (name, value, description, contrast) => token("color", value, description, {
  $cssVar: `--smz-${name}`,
  $legacyChannels: `--smz-color-${name}`,
  $utilities: [{ key: "colors", name: `ui-${name}` }],
  ...contrast ? { $contrast: contrast } : {}
});
var severity = (name, label, base, hover, active, contrast) => ({
  default: color2(name, base, `Cor ${label}: fundo de botão sólido, texto e borda de destaque.`),
  hover: color2(`${name}-hover`, hover, `Cor ${label} sob o ponteiro.`),
  active: color2(`${name}-active`, active, `Cor ${label} pressionada.`),
  contrast: color2(`on-${name}`, contrast, `Texto e ícone sobre a cor ${label}.`, `color.${name}.default`)
});
var same = (value) => ({ light: value, dark: value });
var utility = (key, name) => ({ key, name });
var SMZ_SEMANTIC_TOKENS = {
  color: {
    primary: severity(
      "primary",
      "primária",
      { light: "{blue.600}", dark: "{blue.400}" },
      { light: "{blue.700}", dark: "{blue.300}" },
      { light: "{blue.800}", dark: "{blue.200}" },
      { light: "{white}", dark: "{slate.900}" }
    ),
    danger: severity("danger", "de perigo", same("{red.600}"), same("{red.700}"), same("{red.800}"), same("{white}")),
    success: severity("success", "de sucesso", same("{green.600}"), same("{green.700}"), same("{green.800}"), same("{white}")),
    warning: severity("warning", "de alerta", same("{amber.500}"), same("{amber.600}"), same("{amber.700}"), same("{gray.800}")),
    surface: {
      0: color2("surface-0", { light: "{slate.50}", dark: "{slate.950}" }, "Fundo da página."),
      1: color2("surface-1", { light: "{white}", dark: "{slate.900}" }, "Fundo de cartões e de campos de formulário."),
      2: color2("surface-2", { light: "{white}", dark: "{slate.800}" }, "Fundo de overlays: painéis, menus, diálogos."),
      3: color2("surface-3", { light: "{slate.100}", dark: "{slate.700}" }, "Fundo de item sob o ponteiro e de áreas rebaixadas.")
    },
    fg: {
      default: color2("fg", { light: "{slate.900}", dark: "{slate.100}" }, "Texto principal.", "color.surface.1"),
      muted: color2("fg-muted", { light: "{slate.600}", dark: "{slate.300}" }, "Texto secundário.", "color.surface.1"),
      subtle: color2("fg-subtle", same("{slate.400}"), "Texto de apoio e placeholder.")
    },
    line: {
      default: color2("line", { light: "{slate.200}", dark: "{slate.700}" }, "Borda e divisor."),
      strong: color2("line-strong", { light: "{slate.300}", dark: "{slate.600}" }, "Borda de campo de formulário.")
    },
    focus: color2("focus", { light: "{blue.600}", dark: "{blue.400}" }, "Anel de foco.")
  },
  font: {
    sans: token("fontFamily", "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif", "Família de fonte da interface.", {
      $cssVar: "--smz-font-sans",
      $utilities: [utility("fontFamily", "ui")]
    }),
    mono: token("fontFamily", "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", "Família de fonte monoespaçada.", {
      $cssVar: "--smz-font-mono",
      $utilities: [utility("fontFamily", "ui-mono")]
    })
  },
  text: {
    xs: token("dimension", "0.75rem", "Tamanho de fonte extra pequeno.", { $cssVar: "--smz-text-xs" }),
    sm: token("dimension", "0.8125rem", "Tamanho de fonte pequeno.", { $cssVar: "--smz-text-sm" }),
    md: token("dimension", "0.875rem", "Tamanho de fonte padrão.", { $cssVar: "--smz-text-md" }),
    lg: token("dimension", "1rem", "Tamanho de fonte grande.", { $cssVar: "--smz-text-lg" }),
    xl: token("dimension", "1.125rem", "Tamanho de fonte extra grande.", { $cssVar: "--smz-text-xl" }),
    leading: token("number", "1.5", "Altura de linha.", { $cssVar: "--smz-leading" })
  },
  control: {
    height: {
      sm: token("dimension", "2rem", "Altura de controle pequeno (botão, campo).", {
        $cssVar: "--smz-control-h-sm",
        $density: { compact: "1.75rem", comfortable: "2.5rem" },
        $utilities: [utility("height", "control-sm"), utility("minHeight", "control-sm")]
      }),
      md: token("dimension", "2.5rem", "Altura de controle padrão.", {
        $cssVar: "--smz-control-h",
        $density: { compact: "2rem", comfortable: "3rem" },
        $utilities: [utility("height", "control"), utility("minHeight", "control")]
      }),
      lg: token("dimension", "3rem", "Altura de controle grande.", {
        $cssVar: "--smz-control-h-lg",
        $density: { compact: "2.5rem", comfortable: "3.5rem" },
        $utilities: [utility("height", "control-lg"), utility("minHeight", "control-lg")]
      })
    },
    paddingX: {
      sm: token("dimension", "0.75rem", "Padding horizontal de controle pequeno.", {
        $cssVar: "--smz-control-px-sm",
        $utilities: [utility("padding", "control-x-sm")]
      }),
      md: token("dimension", "1rem", "Padding horizontal de controle padrão.", {
        $cssVar: "--smz-control-px",
        $density: { compact: "0.75rem", comfortable: "1.25rem" },
        $utilities: [utility("padding", "control-x")]
      }),
      lg: token("dimension", "1.5rem", "Padding horizontal de controle grande.", {
        $cssVar: "--smz-control-px-lg",
        $utilities: [utility("padding", "control-x-lg")]
      })
    }
  },
  input: {
    paddingX: {
      sm: token("dimension", "{control.paddingX.sm}", "Padding horizontal de campo de formulário pequeno.", {
        $cssVar: "--smz-input-px-sm",
        $utilities: [utility("padding", "input-x-sm")]
      }),
      md: token("dimension", "{control.paddingX.md}", "Padding horizontal de campo de formulário.", {
        $cssVar: "--smz-input-px",
        $utilities: [utility("padding", "input-x")]
      })
    }
  },
  radius: {
    control: token("dimension", "0.5rem", "Raio de controles: botão, campo, item de lista.", {
      $cssVar: "--smz-radius-control",
      $utilities: [utility("borderRadius", "control"), utility("borderRadius", "border")]
    }),
    card: token("dimension", "0.75rem", "Raio de cartões e painéis.", {
      $cssVar: "--smz-radius-card",
      $utilities: [utility("borderRadius", "card")]
    }),
    overlay: token("dimension", "0.75rem", "Raio de overlays: painel de select, menu, diálogo.", {
      $cssVar: "--smz-radius-overlay",
      $utilities: [utility("borderRadius", "overlay")]
    }),
    pill: token("dimension", "9999px", 'Raio "pílula": botão arredondado, tag e badge arredondados, trilho de switch.', {
      $cssVar: "--smz-radius-pill",
      $utilities: [utility("borderRadius", "pill")]
    })
  },
  opacity: {
    disabled: token("number", "0.5", "Opacidade de controle desabilitado.", {
      $cssVar: "--smz-opacity-disabled",
      $utilities: [utility("opacity", "ui-disabled")]
    })
  },
  shadow: {
    card: token("shadow", "0 1px 2px rgb(0 0 0 / 0.06), 0 1px 3px rgb(0 0 0 / 0.1)", "Sombra de cartão.", {
      $cssVar: "--smz-shadow-card",
      $utilities: [utility("boxShadow", "card")]
    }),
    overlay: token("shadow", "0 8px 24px rgb(0 0 0 / 0.12), 0 2px 6px rgb(0 0 0 / 0.08)", "Sombra de overlay.", {
      $cssVar: "--smz-shadow-overlay",
      $utilities: [utility("boxShadow", "overlay")]
    })
  },
  duration: {
    default: token("duration", "150ms", "Duração das transições de estado.", {
      $cssVar: "--smz-duration",
      $utilities: [utility("transitionDuration", "ui")]
    })
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/catalog.ts
var SMZ_TOKEN_CATALOG = {
  primitive: SMZ_PRIMITIVE_TOKENS,
  semantic: SMZ_SEMANTIC_TOKENS,
  components: SMZ_COMPONENT_TOKENS
};
var LAYERS = [
  ["primitive", "primitive"],
  ["semantic", "semantic"],
  ["components", "component"]
];
var kebab = (segment) => segment.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
function smzTokenCssVar(path) {
  const name = path.split(".").filter((segment) => segment !== "default").map(kebab).join("-");
  return `--smz-${name}`;
}
var SMZ_COMPONENT_PROPERTIES = {
  background: { keys: ["backgroundColor"] },
  color: { keys: ["textColor"] },
  borderColor: { keys: ["borderColor"] },
  ringColor: { keys: ["ringColor"] },
  outlineColor: { keys: ["outlineColor"] },
  fill: { keys: ["fill"] },
  stroke: { keys: ["stroke"] },
  radius: { keys: ["borderRadius"] },
  shadow: { keys: ["boxShadow"] },
  padding: { keys: ["padding"] },
  paddingX: { keys: ["padding"], suffix: "-x" },
  paddingY: { keys: ["padding"], suffix: "-y" },
  margin: { keys: ["margin"] },
  offset: { keys: ["inset", "margin"], suffix: "-offset" },
  gap: { keys: ["gap"] },
  height: { keys: ["height", "minHeight"] },
  width: { keys: ["width", "minWidth"] },
  minWidth: { keys: ["minWidth"], suffix: "-min" },
  maxWidth: { keys: ["maxWidth"], suffix: "-max" },
  maxHeight: { keys: ["maxHeight"], suffix: "-max" },
  size: { keys: ["size", "width", "height"], suffix: "-size" },
  fontSize: { keys: ["fontSize"], suffix: "-size" },
  fontWeight: { keys: ["fontWeight"] },
  fontFamily: { keys: ["fontFamily"], suffix: "-family" },
  lineHeight: { keys: ["lineHeight"] },
  borderWidth: { keys: ["borderWidth"], suffix: "-width" },
  ringWidth: { keys: ["ringWidth"], suffix: "-width" },
  opacity: { keys: ["opacity"] },
  duration: { keys: ["transitionDuration"] },
  zIndex: { keys: ["zIndex"] }
};
function componentUtilities(path) {
  const segments = path.split(".");
  const property = SMZ_COMPONENT_PROPERTIES[segments[segments.length - 1]];
  if (property == null) throw new Error(`Design tokens: "${path}" termina em uma propriedade desconhecida (veja SMZ_COMPONENT_PROPERTIES).`);
  const name = `ui-${segments.slice(0, -1).filter((segment) => segment !== "default").map(kebab).join("-")}${property.suffix ?? ""}`;
  return property.keys.map((key) => ({ key, name }));
}
function flatten(group, layer, prefix, out) {
  for (const [key, node] of Object.entries(group)) {
    const path = prefix === "" ? key : `${prefix}.${key}`;
    if (smzIsTokenDefinition(node)) {
      const definition = node;
      const utilities = definition.$utilities ?? (layer === "component" ? componentUtilities(path) : void 0);
      const components = definition.$components ?? (layer === "component" ? [path.split(".")[0].replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()] : void 0);
      out.push({ ...definition, ...utilities ? { $utilities: utilities } : {}, ...components ? { $components: components } : {}, path, layer, cssVar: definition.$cssVar ?? smzTokenCssVar(path) });
    } else {
      flatten(node, layer, path, out);
    }
  }
}
function build() {
  const out = [];
  for (const [key, layer] of LAYERS) flatten(SMZ_TOKEN_CATALOG[key], layer, "", out);
  return out;
}
var SMZ_TOKENS = build();
var BY_PATH = new Map(SMZ_TOKENS.map((item) => [item.path, item]));
function smzFindToken(path) {
  return BY_PATH.get(path);
}
function smzTokenGalleryEntries(component) {
  return SMZ_TOKEN_GALLERY_ENTRIES[component] ?? [component];
}
var REFERENCE = /\{([^{}]+)\}/g;
function smzTokenVarExpression(item, depth = 0) {
  if (item.layer !== "component") return `var(${item.cssVar})`;
  if (typeof item.$value !== "string") throw new Error(`Design tokens: "${item.path}" é de componente e não pode ter valor por modo; aponte para um semântico.`);
  if (depth > 16) throw new Error(`Design tokens: referência circular em "${item.path}".`);
  const fallback = item.$value.replace(REFERENCE, (_, reference) => {
    const target = BY_PATH.get(reference);
    if (target == null || target.layer === "primitive") throw new Error(`Design tokens: "${item.path}" precisa referenciar token semântico ou de componente, não "{${reference}}".`);
    return smzTokenVarExpression(target, depth + 1);
  });
  return `var(${item.cssVar}, ${fallback})`;
}

// projects/ngx-smz-ui-kit/src/lib/theme/engine/color.ts
var NAMED = { white: "#ffffff", black: "#000000" };
var clamp = (value, max) => Math.min(max, Math.max(0, value));
var channel = (raw) => raw.endsWith("%") ? parseFloat(raw) / 100 * 255 : parseFloat(raw);
var alpha2 = (raw) => {
  if (raw == null || raw === "") return 1;
  return clamp(raw.endsWith("%") ? parseFloat(raw) / 100 : parseFloat(raw), 1);
};
function smzParseColor(input) {
  const value = (NAMED[input.trim().toLowerCase()] ?? input).trim();
  const hex = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(value);
  if (hex) {
    const digits = hex[1].length <= 4 ? hex[1].split("").map((digit) => digit + digit).join("") : hex[1];
    const number2 = parseInt(digits.slice(0, 6), 16);
    return {
      r: Math.floor(number2 / 65536) % 256,
      g: Math.floor(number2 / 256) % 256,
      b: number2 % 256,
      a: digits.length === 8 ? parseInt(digits.slice(6), 16) / 255 : 1
    };
  }
  const fn = /^rgba?\(\s*([\d.]+%?)[\s,]+([\d.]+%?)[\s,]+([\d.]+%?)\s*(?:[,/]\s*([\d.]+%?)\s*)?\)$/i.exec(value);
  const bare = fn ?? /^([\d.]+)\s+([\d.]+)\s+([\d.]+)$/.exec(value);
  if (bare) {
    return {
      r: clamp(Math.round(channel(bare[1])), 255),
      g: clamp(Math.round(channel(bare[2])), 255),
      b: clamp(Math.round(channel(bare[3])), 255),
      a: alpha2(bare[4])
    };
  }
  return null;
}
function smzToChannels(color3) {
  return `${color3.r} ${color3.g} ${color3.b}`;
}
var linear = (value) => {
  const unit = value / 255;
  return unit <= 0.04045 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
};
function smzLuminance(color3) {
  return 0.2126 * linear(color3.r) + 0.7152 * linear(color3.g) + 0.0722 * linear(color3.b);
}
function smzComposite(foreground, background) {
  const mix = (front, back) => Math.round(front * foreground.a + back * (1 - foreground.a));
  return { r: mix(foreground.r, background.r), g: mix(foreground.g, background.g), b: mix(foreground.b, background.b), a: 1 };
}
function smzContrastRatio(foreground, background) {
  const front = smzLuminance(foreground.a < 1 ? smzComposite(foreground, background) : foreground);
  const back = smzLuminance(background);
  const [lighter, darker] = front >= back ? [front, back] : [back, front];
  return (lighter + 0.05) / (darker + 0.05);
}
var SMZ_CONTRAST_AA = 4.5;

// projects/ngx-smz-ui-kit/src/lib/theme/engine/theme.models.ts
var SMZ_THEME_MODES = ["light", "dark"];

// projects/ngx-smz-ui-kit/src/lib/theme/engine/define.ts
var REFERENCE2 = /\{([^{}]+)\}/g;
function smzTokenReferences(value) {
  return Array.from(value.matchAll(REFERENCE2), (match) => match[1]);
}
var MODE_KEYS = new Set(SMZ_THEME_MODES);
function collect(tree, layer, prefix, modes, into, problems) {
  for (const [key, node] of Object.entries(tree ?? {})) {
    if (prefix === "" && MODE_KEYS.has(key)) {
      collect(node, layer, "", [key], into, problems);
      continue;
    }
    const path = prefix === "" ? key : `${prefix}.${key}`;
    if (node != null && typeof node === "object") {
      collect(node, layer, path, modes, into, problems);
      continue;
    }
    if (node == null) continue;
    const target = smzFindToken(path);
    if (target == null || target.layer !== layer) {
      problems.push(`token desconhecido na camada ${layer}: "${path}"`);
      continue;
    }
    const value = String(node);
    const entry = into[path] ??= {};
    for (const mode of modes) entry[mode] = value;
  }
}
function checkReferences(overrides, problems) {
  const layerOrder = { primitive: 0, semantic: 1, component: 2 };
  for (const [path, override] of Object.entries(overrides)) {
    const owner = smzFindToken(path);
    if (owner == null) continue;
    for (const value of Object.values(override)) {
      for (const reference of smzTokenReferences(value ?? "")) {
        const target = smzFindToken(reference);
        if (target == null) problems.push(`"${path}" referencia um token que não existe: "{${reference}}"`);
        else if (layerOrder[target.layer] > layerOrder[owner.layer]) problems.push(`"${path}" (${owner.layer}) não pode referenciar "{${reference}}" (${target.layer})`);
        else if (reference === path) problems.push(`"${path}" referencia a si mesmo`);
      }
    }
  }
}
function mergeDefaults(base, extra) {
  const out = { ...base };
  for (const [component, values] of Object.entries(extra ?? {})) out[component] = { ...out[component] ?? {}, ...values };
  return out;
}
var SMZ_DEFAULT_THEME = Object.freeze({
  name: "default",
  overrides: Object.freeze({}),
  base: Object.freeze({ rootFontSize: 16, scale: 1 }),
  density: "normal",
  defaults: Object.freeze({})
});
function defineSmzTheme(definition) {
  const parent = definition.extends ?? SMZ_DEFAULT_THEME;
  const own = {};
  const problems = [];
  collect(definition.primitive, "primitive", "", SMZ_THEME_MODES, own, problems);
  collect(definition.semantic, "semantic", "", SMZ_THEME_MODES, own, problems);
  collect(definition.components, "component", "", SMZ_THEME_MODES, own, problems);
  checkReferences(own, problems);
  if (problems.length > 0) throw new Error(`defineSmzTheme(${definition.name ?? "tema"}): ${problems.join("; ")}`);
  const overrides = {};
  for (const [path, override] of Object.entries(parent.overrides)) overrides[path] = { ...override };
  for (const [path, override] of Object.entries(own)) overrides[path] = { ...overrides[path] ?? {}, ...override };
  return Object.freeze({
    name: definition.name ?? parent.name,
    overrides: Object.freeze(overrides),
    base: Object.freeze({ ...parent.base, ...definition.base ?? {} }),
    density: definition.density ?? parent.density,
    defaults: Object.freeze(mergeDefaults(parent.defaults, definition.defaults))
  });
}
function smzCatalogSummary() {
  const summary = { primitive: 0, semantic: 0, component: 0 };
  for (const item of SMZ_TOKENS) summary[item.layer] += 1;
  return summary;
}

// projects/ngx-smz-ui-kit/src/lib/theme/engine/to-css.ts
var REFERENCE3 = /\{([^{}]+)\}/g;
var MAX_DEPTH = 16;
function smzRawTokenValue(theme, item, mode) {
  const override = theme.overrides[item.path]?.[mode];
  if (override != null) return override;
  return typeof item.$value === "string" ? item.$value : item.$value[mode];
}
function smzLiteralTokenValue(theme, path, mode, depth = 0) {
  const item = smzFindToken(path);
  if (item == null || depth > MAX_DEPTH) return "";
  return smzRawTokenValue(theme, item, mode).replace(REFERENCE3, (_, reference) => smzLiteralTokenValue(theme, reference, mode, depth + 1));
}
function compile(theme, item, mode) {
  return smzRawTokenValue(theme, item, mode).replace(REFERENCE3, (_, reference) => {
    const target = smzFindToken(reference);
    if (target == null) return "";
    return target.layer === "primitive" ? smzLiteralTokenValue(theme, reference, mode) : smzTokenVarExpression(target);
  });
}
var REM = /(-?\d*\.?\d+)rem\b/g;
function scaleDimension(value, factor) {
  if (factor === 1) return value;
  return value.replace(REM, (_, amount) => `${Number((parseFloat(amount) * factor).toFixed(5))}rem`);
}
function smzDimensionFactor(theme) {
  return 16 / theme.base.rootFontSize * theme.base.scale;
}
function declaresComponentToken(theme, item, factor) {
  if (theme.overrides[item.path] != null) return true;
  return factor !== 1 && item.$type === "dimension" && typeof item.$value === "string" && /\drem\b/.test(item.$value);
}
function desired(theme) {
  const out = { light: {}, dark: {}, warnings: [] };
  const factor = smzDimensionFactor(theme);
  for (const item of SMZ_TOKENS) {
    if (item.layer === "primitive") continue;
    if (item.layer === "component" && !declaresComponentToken(theme, item, factor)) continue;
    for (const mode of SMZ_THEME_MODES) {
      const compiled = item.$type === "dimension" ? scaleDimension(compile(theme, item, mode), factor) : compile(theme, item, mode);
      if (item.$legacyChannels == null) {
        out[mode][item.cssVar] = compiled;
        continue;
      }
      const literal = smzParseColor(smzLiteralTokenValue(theme, item.path, mode));
      if (literal != null) out[mode][item.$legacyChannels] = smzToChannels(literal);
      else if (theme.overrides[item.path]?.[mode] != null) {
        out.warnings.push(`${item.path} (${mode}): "${compiled}" não é uma cor literal, então o alias em canais ${item.$legacyChannels} mantém o valor anterior.`);
      }
      out[mode][item.cssVar] = literal != null && literal.a === 1 ? `rgb(var(${item.$legacyChannels}))` : compiled;
    }
  }
  return out;
}
function fullBlocks(theme) {
  const want = desired(theme);
  const dark = {};
  for (const [name, value] of Object.entries(want.dark)) if (want.light[name] !== value) dark[name] = value;
  const density = {};
  const factor = smzDimensionFactor(theme);
  for (const item of SMZ_TOKENS) {
    for (const [level, value] of Object.entries(item.$density ?? {})) {
      (density[level] ??= {})[item.cssVar] = scaleDimension(value, factor);
    }
  }
  return { light: want.light, dark, density, warnings: want.warnings };
}
var defaultBlocks = null;
function smzThemeCssBlocks(theme, options = {}) {
  if (options.full) return fullBlocks(theme);
  const base = defaultBlocks ??= fullBlocks(SMZ_DEFAULT_THEME);
  const want = desired(theme);
  const light = {};
  const dark = {};
  for (const [name, value] of Object.entries(want.light)) if (base.light[name] !== value) light[name] = value;
  for (const [name, value] of Object.entries(want.dark)) {
    const fallback = base.dark[name] ?? light[name] ?? base.light[name];
    if (fallback !== value) dark[name] = value;
  }
  const density = {};
  if (smzDimensionFactor(theme) !== 1) Object.assign(density, fullBlocks(theme).density);
  return { light, dark, density, warnings: want.warnings };
}
var VAR_REFERENCE = /var\((--[\w-]+)/g;
function withDependents(emitted, all) {
  const out = { ...emitted };
  for (let changed = true; changed; ) {
    changed = false;
    for (const [name, value] of Object.entries(all)) {
      if (name in out) continue;
      if (Array.from(value.matchAll(VAR_REFERENCE)).some((match) => match[1] in out)) {
        out[name] = value;
        changed = true;
      }
    }
  }
  return out;
}
var block = (selector, declarations) => {
  const lines = Object.entries(declarations).map(([name, value]) => `  ${name}: ${value};`);
  return lines.length === 0 ? "" : `${selector} {
${lines.join("\n")}
}
`;
};
var SMZ_DARK_ROOT_SELECTORS = [":root[data-smz-mode='dark']", ":root.app-dark", ":root.dark"];
function smzThemeToCss(theme, options = {}) {
  const blocks = smzThemeCssBlocks(theme, { full: options.full });
  const scope = options.scope;
  if (scope != null && !options.full) {
    const all = desired(theme);
    blocks.light = withDependents(blocks.light, all.light);
    blocks.dark = withDependents({ ...blocks.dark }, all.dark);
    for (const name of Object.keys(blocks.light)) if (!(name in blocks.dark) && all.dark[name] !== blocks.light[name]) blocks.dark[name] = all.dark[name];
  }
  const base = scope ?? ":root";
  const dark = scope == null ? SMZ_DARK_ROOT_SELECTORS.join(",\n") : [...SMZ_DARK_ROOT_SELECTORS.map((root) => `${root} ${scope}`), `${scope}[data-smz-mode='dark']`].join(",\n");
  const density = (level) => scope == null ? `:root[data-smz-density='${level}']` : `${scope}[data-smz-density='${level}'], :root[data-smz-density='${level}'] ${scope}`;
  return [
    block(base, blocks.light),
    block(dark, blocks.dark),
    ...Object.entries(blocks.density).map(([level, declarations]) => block(density(level), declarations ?? {}))
  ].filter(Boolean).join("\n");
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SMZ_COMPONENT_PROPERTIES,
  SMZ_CONTRAST_AA,
  SMZ_DARK_ROOT_SELECTORS,
  SMZ_DEFAULT_THEME,
  SMZ_TOKENS,
  SMZ_TOKEN_CATALOG,
  SMZ_TOKEN_GALLERY_ENTRIES,
  defineSmzTheme,
  smzCatalogSummary,
  smzComposite,
  smzContrastRatio,
  smzDimensionFactor,
  smzFindToken,
  smzIsTokenDefinition,
  smzLiteralTokenValue,
  smzLuminance,
  smzParseColor,
  smzRawTokenValue,
  smzThemeCssBlocks,
  smzThemeToCss,
  smzToChannels,
  smzTokenCssVar,
  smzTokenGalleryEntries,
  smzTokenReferences,
  smzTokenVarExpression,
  token
});
