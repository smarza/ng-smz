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
  SMZ_THEME_PRESETS: () => SMZ_THEME_PRESETS,
  SMZ_TOKENS: () => SMZ_TOKENS,
  SMZ_TOKEN_CATALOG: () => SMZ_TOKEN_CATALOG,
  SMZ_TOKEN_GALLERY_ENTRIES: () => SMZ_TOKEN_GALLERY_ENTRIES,
  defineSmzTheme: () => defineSmzTheme,
  smzAthenaPreset: () => smzAthenaPreset,
  smzCatalogSummary: () => smzCatalogSummary,
  smzComposite: () => smzComposite,
  smzContrastRatio: () => smzContrastRatio,
  smzDefaultPreset: () => smzDefaultPreset,
  smzDimensionFactor: () => smzDimensionFactor,
  smzFindToken: () => smzFindToken,
  smzHephaestusPreset: () => smzHephaestusPreset,
  smzIsTokenDefinition: () => smzIsTokenDefinition,
  smzLegacyPrimePreset: () => smzLegacyPrimePreset,
  smzLiteralTokenValue: () => smzLiteralTokenValue,
  smzLuminance: () => smzLuminance,
  smzParseColor: () => smzParseColor,
  smzRawTokenValue: () => smzRawTokenValue,
  smzThemeCssBlocks: () => smzThemeCssBlocks,
  smzThemeToCss: () => smzThemeToCss,
  smzToChannels: () => smzToChannels,
  smzTokenCssVar: () => smzTokenCssVar,
  smzTokenDefaultVar: () => smzTokenDefaultVar,
  smzTokenGalleryEntries: () => smzTokenGalleryEntries,
  smzTokenReferences: () => smzTokenReferences,
  smzTokenVarExpression: () => smzTokenVarExpression,
  token: () => token
});
module.exports = __toCommonJS(stdin_exports);

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/gallery-entries.ts
var SMZ_TOKEN_GALLERY_ENTRIES = {
  "table": ["smz-tables"],
  // `tree.header.title.*` só aparece no cabeçalho do `smz-ui-tree` do core.
  "tree": ["tree", "smz-trees"],
  "tree-with-details": ["smz-tree-with-details"],
  "dynamic-dialog": ["smz-dialogs", "smz-ui-guides", "smz-export-dialog"],
  "form": ["smz-forms"],
  "data-info": ["smz-data-info"],
  "export-dialog": ["smz-export-dialog"],
  "dock": ["smz-dock"],
  "messages": ["smz-messages"],
  "notifications": ["smz-notifications"],
  "faqs": ["smz-faqs"],
  "card-list": ["smz-cards"],
  "comments": ["smz-comments"],
  "document": ["smz-documents"],
  "event-timeline": ["smz-timeline"],
  "info-date": ["smz-info-date"],
  "side-content": ["smz-side-content"],
  "svg": ["smz-svg"],
  "drag-drop": ["smz-drag-drop"],
  "chart": ["smz-charts"],
  "gauge": ["smz-gauge"],
  "layout": ["layout-shell", "layout-topbar", "layout-menu", "layout-footer"],
  "layout-errors": ["layout-errors"],
  "configurator": ["layout-configurator"],
  "theme-editor": ["smz-theme-editor"],
  // Sem entrada na galeria: as páginas de `smz-access` só renderizam com `.authorization()` configurado no app
  // (estados de usuários, perfis, claims e tenants) e com a API. Lista vazia = grupo ainda não conferido por captura.
  "access": [],
  // Sem entrada na galeria: `smz-tenant-switch` só aparece com usuário autenticado, `allowTenantSwitching` ligado e
  // os tenants do usuário no estado do app.
  "tenant-switch": []
};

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

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/access.ts
var ACCESS_TOKENS = {
  icon: {
    fontSize: dimension("{text.xl}", "Tamanho dos ícones de situação nas colunas das tabelas de acesso."),
    lineHeight: dimension("1.75rem", "Altura de linha dos ícones de situação nas colunas das tabelas de acesso."),
    success: {
      color: color("#22c55e", "Ícone de situação positiva: usuário confirmado, claim desprotegido.")
    },
    danger: {
      color: color("#ef4444", "Ícone de situação restritiva: claim protegido.")
    },
    warning: {
      color: color("#f59e0b", "Ícone de situação pendente: usuário não confirmado.")
    }
  },
  user: {
    avatar: {
      width: dimension("3.5rem", "Largura da foto do usuário na tabela de usuários.")
    }
  },
  role: {
    name: {
      fontWeight: fontWeight("700", "Peso da fonte do nome do perfil na tabela de perfis.")
    },
    more: {
      radius: dimension("0.375rem", 'Raio do botão "Ver mais" dos claims de um perfil.'),
      paddingX: dimension("0.625rem", 'Padding horizontal do botão "Ver mais" dos claims de um perfil.'),
      paddingY: dimension("0.375rem", 'Padding vertical do botão "Ver mais" dos claims de um perfil.'),
      fontSize: dimension("{text.md}", 'Tamanho de fonte do botão "Ver mais" dos claims de um perfil.'),
      lineHeight: dimension("1.25rem", 'Altura de linha do botão "Ver mais" dos claims de um perfil.'),
      fontWeight: fontWeight("600", 'Peso da fonte do botão "Ver mais" dos claims de um perfil.'),
      background: color("#fbbf24", 'Fundo do botão "Ver mais" dos claims de um perfil.'),
      color: color("#000000", 'Texto do botão "Ver mais" dos claims de um perfil.'),
      shadow: shadow("0 1px 2px 0 rgb(0 0 0 / 0.05)", 'Sombra do botão "Ver mais" dos claims de um perfil.'),
      hover: {
        background: color("#fcd34d", 'Fundo do botão "Ver mais" dos claims de um perfil sob o ponteiro.')
      },
      focus: {
        outlineColor: color("#f59e0b", 'Contorno de foco do botão "Ver mais" dos claims de um perfil.')
      }
    }
  },
  claim: {
    allow: {
      color: color("#1a9c2a", "Ícone do claim liberado na lista de claims do usuário.")
    },
    block: {
      color: color("#9c1a1a", "Ícone do claim bloqueado na lista de claims do usuário.")
    }
  }
};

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
    },
    disabled: {
      opacity: number("{opacity.disabled}", "Opacidade do cabeçalho do painel desabilitado do acordeão.")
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
      opacity: number("{input.disabled.opacity}", "Opacidade do campo do auto-complete desabilitado."),
      background: color("{autoComplete.field.background}", "Fundo do campo do auto-complete desabilitado."),
      color: color("{autoComplete.field.color}", "Texto do campo do auto-complete desabilitado."),
      borderColor: color("{autoComplete.field.borderColor}", "Borda do campo do auto-complete desabilitado.")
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
    width: dimension(`{control.height.${name}}`, `Largura do botão ${label} que só tem ícone.`),
    height: dimension(`{button.${name}.height}`, `Altura do botão ${label} que só tem ícone (quadrado).`),
    rounded: {
      height: dimension(`{button.${name}.iconOnly.height}`, `Altura do botão ${label} arredondado (\`rounded\`) que só tem ícone. Padrão: a do quadrado.`)
    }
  }
});
var BUTTON_TOKENS = {
  radius: dimension("{radius.control}", "Raio do botão."),
  rounded: {
    radius: dimension("{radius.pill}", "Raio do botão arredondado (`rounded`).")
  },
  raised: {
    shadow: shadow(
      "0 3px 1px -2px rgba(0,0,0,0.2), 0 2px 2px 0 rgba(0,0,0,0.14), 0 1px 5px 0 rgba(0,0,0,0.12)",
      "Sombra do botão elevado (input `raised`)."
    )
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

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/card-list.ts
var CARD_LIST_TOKENS = {
  header: {
    title: {
      fontSize: dimension("{text.xl}", "Tamanho de fonte do título da lista de cartões."),
      lineHeight: dimension("1.75rem", "Altura de linha do título da lista de cartões.")
    }
  },
  divider: {
    borderColor: color("{color.surface.3}", "Divisor entre os itens da lista de cartões na visão em lista.")
  },
  item: {
    title: {
      fontWeight: fontWeight("700", "Peso da fonte do título do cartão.")
    },
    subtitle: {
      fontSize: dimension("{text.md}", "Tamanho de fonte do subtítulo do cartão."),
      lineHeight: dimension("1.25rem", "Altura de linha do subtítulo do cartão.")
    },
    text: {
      fontSize: dimension("{text.md}", "Tamanho de fonte dos textos e das informações do cartão."),
      lineHeight: dimension("1.25rem", "Altura de linha dos textos e das informações do cartão.")
    },
    caption: {
      fontSize: dimension("{text.xs}", "Tamanho de fonte da legenda do título e das informações do cartão."),
      lineHeight: dimension("1rem", "Altura de linha da legenda do título e das informações do cartão."),
      color: color("{color.fg.muted}", "Texto da legenda do título e das informações do cartão.")
    },
    tag: {
      paddingX: dimension("0.5rem", "Padding horizontal da etiqueta do cartão."),
      paddingY: dimension("0.25rem", "Padding vertical da etiqueta do cartão."),
      radius: dimension("0.25rem", "Raio da etiqueta do cartão."),
      fontSize: dimension("{text.md}", "Tamanho de fonte da etiqueta do cartão."),
      lineHeight: dimension("1.25rem", "Altura de linha da etiqueta do cartão."),
      background: color("#e5e7eb", "Fundo da etiqueta do cartão."),
      color: color("#f8fafc", "Texto da etiqueta do cartão.")
    },
    bullet: {
      size: dimension("1rem", "Largura e altura do marcador de cada informação do cartão."),
      radius: dimension("1rem", "Raio do marcador de cada informação do cartão."),
      background: color("#e5e7eb", "Fundo do marcador de cada informação do cartão.")
    },
    image: {
      height: dimension("15rem", "Altura da imagem do cartão de imagem com detalhes."),
      radius: dimension("{radius.control}", "Raio da imagem do cartão de imagem com detalhes.")
    }
  },
  info: {
    radius: dimension("{radius.control}", "Raio do cartão de informações (modelo info A)."),
    padding: dimension("0.75rem", "Padding do cartão de informações (modelo info A)."),
    bar: {
      borderWidth: dimension("8px", "Largura da barra lateral do cartão de informações (modelo info A).")
    }
  },
  flip: {
    duration: duration("200ms", "Duração da virada do cartão que vira (flip card).")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/chart.ts
var CHART_TOKENS = {
  title: {
    color: color("#666", "Cor do título do gráfico.")
  },
  legend: {
    color: color("#666", "Cor do texto da legenda do gráfico.")
  },
  axis: {
    color: color("#666", "Cor dos rótulos e dos títulos dos eixos do gráfico.")
  },
  grid: {
    color: color("rgba(0, 0, 0, 0.1)", "Cor das linhas de grade e da linha dos eixos do gráfico.")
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
    borderWidth: dimension("1px", "Espessura da borda da caixa do checkbox."),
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

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/comments.ts
var COMMENTS_TOKENS = {
  author: {
    fontWeight: fontWeight("700", "Peso da fonte do nome de quem escreveu o comentário.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/configurator.ts
var CONFIGURATOR_TOKENS = {
  offset: dimension("3.25rem", "Distância do painel do configurador ao topo do botão que o abre."),
  shadow: shadow("0px 3px 5px rgba(0,0,0,0.02), 0px 0px 2px rgba(0,0,0,0.05), 0px 1px 4px rgba(0,0,0,0.08)", "Sombra do painel do configurador."),
  label: {
    fontWeight: fontWeight("600", "Peso da fonte dos rótulos das seções do configurador.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/data-info.ts
var DATA_INFO_TOKENS = {
  image: {
    maxWidth: dimension("250px", "Largura máxima da imagem do aviso de lista vazia.")
  },
  title: {
    fontSize: dimension("{layout.heading.h3.fontSize}", "Tamanho de fonte do título (mensagem) do aviso de lista vazia. Padrão: o do título h3 da casca.")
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
      opacity: number("{input.disabled.opacity}", "Opacidade do campo do date-picker desabilitado."),
      background: color("{datePicker.field.background}", "Fundo do campo do date-picker desabilitado."),
      color: color("{datePicker.field.color}", "Texto do campo do date-picker desabilitado."),
      borderColor: color("{datePicker.field.borderColor}", "Borda do campo do date-picker desabilitado.")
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
    borderColor: color("{color.line.default}", "Divisor abaixo do cabeçalho do dialog e borda do botão fechar na variante `outlined`."),
    background: color("transparent", "Fundo do cabeçalho do dialog. Os cantos de cima seguem `dialog.radius`. Para um cabeçalho escuro, ajuste também `dialog.action.color` e `dialog.action.hover.*`."),
    color: color("{dialog.color}", "Texto (título) do cabeçalho do dialog.")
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
      background: color("{color.surface.3}", "Fundo dos botões de maximizar e fechar do dialog sob o ponteiro."),
      color: color("{dialog.action.color}", "Ícone dos botões de maximizar e fechar do dialog sob o ponteiro.")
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

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/dock.ts
var DOCK_TOKENS = {
  zIndex: number("50", "Camada (z-index) da barra de diálogos minimizados."),
  item: {
    width: dimension("4rem", "Largura de cada item (ícone da janela minimizada) do dock.")
  },
  label: {
    color: color("#000", "Texto do rótulo sobre o ícone do item do dock."),
    fontWeight: fontWeight("500", "Peso da fonte do rótulo do item do dock.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/document.ts
var DOCUMENT_TOKENS = {
  viewer: {
    background: color("{color.surface.1}", "Fundo da área do visualizador, em volta da folha do documento.")
  },
  paper: {
    background: color("#ffffff", "Fundo da folha do documento."),
    color: color("#000000", "Texto da folha do documento."),
    borderColor: color("#ffffff", "Borda da folha do documento."),
    shadow: shadow("0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)", "Sombra da folha do documento.")
  },
  text: {
    base: {
      fontSize: dimension("1em", "Tamanho de fonte do texto padrão do documento (`smz-document-text-base`)."),
      lineHeight: dimension("1.5em", "Altura de linha do texto padrão do documento (`smz-document-text-base`).")
    },
    xs: {
      fontSize: dimension("0.75em", "Tamanho de fonte do texto extra pequeno do documento (`smz-document-text-xs`)."),
      lineHeight: dimension("1em", "Altura de linha do texto extra pequeno do documento (`smz-document-text-xs`).")
    },
    lg: {
      fontSize: dimension("1.125em", "Tamanho de fonte do texto grande do documento (`smz-document-text-lg`)."),
      lineHeight: dimension("1.75em", "Altura de linha do texto grande do documento (`smz-document-text-lg`).")
    },
    "2xl": {
      fontSize: dimension("1.5em", "Tamanho de fonte do texto de título do documento (`smz-document-text-2xl`)."),
      lineHeight: dimension("2em", "Altura de linha do texto de título do documento (`smz-document-text-2xl`).")
    }
  },
  cell: {
    borderColor: color("#424242", "Borda das células do documento (`smz-document-border` e variações por lado)."),
    borderWidth: dimension("1px", "Espessura da borda das células do documento.")
  },
  content: {
    background: color("#ffffff", "Fundo de cada bloco de conteúdo do documento.")
  },
  title: {
    background: color("#e5e7eb", "Fundo do título do documento."),
    color: color("#000000", "Texto do título do documento."),
    fontWeight: fontWeight("700", "Peso da fonte do título do documento.")
  },
  subTitle: {
    color: color("#000000", "Texto do subtítulo do documento."),
    fontWeight: fontWeight("700", "Peso da fonte do subtítulo do documento.")
  },
  field: {
    label: {
      color: color("#000000", "Texto do rótulo do campo do documento.")
    },
    text: {
      color: color("#000000", "Texto do valor do campo do documento.")
    },
    alert: {
      color: color("red", "Texto do valor do campo do documento em alerta (`useAlert`).")
    }
  },
  table: {
    background: color("#ffffff", "Fundo da tabela do documento."),
    color: color("#000000", "Texto da tabela do documento."),
    header: {
      background: color("#e5e7eb", "Fundo do cabeçalho das colunas da tabela do documento.")
    }
  },
  component: {
    background: color("#ffffff", "Fundo da célula de componente injetado do documento."),
    color: color("#000000", "Texto da célula de componente injetado do documento.")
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

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/dynamic-dialog.ts
var DYNAMIC_DIALOG_TOKENS = {
  background: color("{dialog.background}", "Fundo do diálogo do core."),
  color: color("{dialog.color}", "Texto do diálogo do core."),
  borderColor: color("{dialog.borderColor}", "Borda do diálogo do core."),
  radius: dimension("{dialog.radius}", "Raio do diálogo do core."),
  shadow: shadow("{dialog.shadow}", "Sombra do diálogo do core."),
  fontSize: dimension("{text.md}", "Tamanho de fonte base do diálogo do core."),
  mask: {
    background: color("rgb(0 0 0 / 0.4)", "Fundo da máscara atrás do diálogo modal do core.")
  },
  header: {
    padding: token(
      "dimension",
      "1.25rem 1.25rem 0",
      "Padding do cabeçalho do diálogo do core, todos os lados (base 0 por padrão: o espaço vem do conteúdo). Definido pelo app (tema, tema por escopo ou `setVariable`), vence `behaviors.contentPadding`, que sem ele dá o topo e as laterais do cabeçalho. A variável só existe quando o app a define; o padrão convertido por `base.rootFontSize` e `base.scale` fica em `--smz-dynamic-dialog-header-padding-default`.",
      { $appDefinedOnly: true }
    ),
    gap: dimension("0.5rem", "Espaço entre o título e as ações do cabeçalho do diálogo do core."),
    background: color("{dialog.header.background}", "Fundo do cabeçalho do diálogo do core."),
    color: color("{dynamicDialog.color}", "Texto (título) do cabeçalho do diálogo do core. Segue `dynamicDialog.color`; para um cabeçalho escuro, defina este token junto com `dynamicDialog.header.background`.")
  },
  title: {
    fontSize: dimension("1.25rem", "Tamanho de fonte do título do diálogo do core."),
    fontWeight: fontWeight("600", "Peso da fonte do título do diálogo do core.")
  },
  action: {
    size: dimension("2rem", "Largura e altura dos botões do cabeçalho do diálogo do core (minimizar, maximizar, fechar)."),
    radius: dimension("{dialog.action.radius}", "Raio dos botões do cabeçalho do diálogo do core."),
    borderColor: color("{color.line.default}", "Cor da borda dos botões do cabeçalho do diálogo do core (aparece com `dynamicDialog.action.borderWidth`)."),
    borderWidth: dimension("0", "Espessura da borda dos botões do cabeçalho do diálogo do core (fechar, maximizar, minimizar). Sem borda por padrão."),
    color: color("{dialog.action.color}", "Ícone dos botões do cabeçalho do diálogo do core."),
    duration: duration("{dialog.action.duration}", "Duração da transição de cor dos botões do cabeçalho do diálogo do core."),
    hover: {
      background: color("{dialog.action.hover.background}", "Fundo dos botões do cabeçalho do diálogo do core sob o ponteiro."),
      color: color("{color.fg.default}", "Ícone dos botões do cabeçalho do diálogo do core sob o ponteiro. Não segue `dialog.action.hover.color`: num cabeçalho escuro, defina este token também.")
    },
    focus: {
      outlineColor: color("{dialog.action.focus.ringColor}", "Contorno de foco dos botões do cabeçalho do diálogo do core.")
    }
  },
  content: {
    padding: dimension("1.25rem", "Padding lateral e inferior da área de conteúdo do diálogo do core.")
  },
  footer: {
    padding: token(
      "dimension",
      "1.25rem",
      "Padding lateral e inferior do rodapé do diálogo do core (o topo é 0). Um valor só (`1rem`): a forma abreviada (`0.75rem 1rem`) invalida o padding do rodapé. Definido pelo app (tema, tema por escopo ou `setVariable`), vence `behaviors.contentPadding`, que sem ele dá as laterais e a base do rodapé. A variável só existe quando o app a define; o padrão convertido por `base.rootFontSize` e `base.scale` fica em `--smz-dynamic-dialog-footer-padding-default`.",
      { $appDefinedOnly: true }
    ),
    gap: dimension("{dialog.footer.gap}", "Espaço entre os botões do rodapé do diálogo do core.")
  },
  overlayPanel: {
    shadow: shadow("0 1px 3px rgb(0 0 0 / 30%)", "Sombra do painel ancorado."),
    offset: dimension("10px", "Distância entre o painel ancorado e o elemento alvo.")
  },
  guide: {
    step: {
      background: color("{color.surface.0}", "Fundo do marcador de passo do rodapé de guia."),
      active: {
        background: color("{color.primary.default}", "Fundo do marcador do passo atual do rodapé de guia.")
      }
    }
  },
  formScale: {
    fontSize: token(
      "dimension",
      "1rem",
      "Tamanho de fonte base dos formulários do core. O preset do app (`globalStyleScale`, em rem) sobrescreve em runtime.",
      { $cssVar: "--smz-form-global-scale" }
    )
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/easy-table.ts
var EASY_TABLE_TOKENS = {
  radius: dimension("{radius.control}", "Raio do contêiner da easy table."),
  shadow: shadow("0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)", "Sombra do contêiner da easy table."),
  title: {
    fontSize: dimension("1.25rem", "Tamanho de fonte do título da easy table.")
  },
  header: {
    background: color("#f9fafb", "Fundo do cabeçalho da easy table."),
    borderColor: color("#e5e7eb", "Divisor abaixo do cabeçalho da easy table.")
  },
  row: {
    borderColor: color("#f3f4f6", "Divisor entre as linhas da easy table."),
    odd: {
      background: color("#ffffff", "Fundo da linha ímpar (primeira, terceira…) e da linha de tabela vazia da easy table.")
    },
    even: {
      background: color("#f9fafb", "Fundo da linha par (segunda, quarta…) da easy table.")
    }
  },
  paginator: {
    radius: dimension("0.375rem", "Raio do grupo de botões do paginador da easy table."),
    shadow: shadow("0 1px 2px 0 rgb(0 0 0 / 0.05)", "Sombra do grupo de botões do paginador da easy table."),
    fontSize: dimension("{text.md}", "Tamanho de fonte do paginador da easy table."),
    fontWeight: fontWeight("500", "Peso da fonte dos números e dos botões do paginador da easy table."),
    background: color("#ffffff", "Fundo da faixa do paginador da easy table."),
    color: color("#374151", "Texto do resumo e das reticências do paginador da easy table."),
    borderColor: color("#e5e7eb", "Divisor acima do paginador da easy table."),
    button: {
      background: color("#ffffff", "Fundo dos botões do paginador da easy table."),
      color: color("#6b7280", "Texto e ícone dos botões de página e de navegação do paginador da easy table."),
      borderColor: color("#d1d5db", "Borda dos botões do paginador da easy table."),
      hover: {
        background: color("#f9fafb", "Fundo do botão do paginador da easy table sob o ponteiro.")
      }
    },
    page: {
      current: {
        background: color("#eef2ff", "Fundo do botão da página atual no paginador da easy table."),
        color: color("#4f46e5", "Texto do botão da página atual no paginador da easy table."),
        borderColor: color("#6366f1", "Borda do botão da página atual no paginador da easy table.")
      }
    }
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/event-timeline.ts
var EVENT_TIMELINE_TOKENS = {
  title: {
    fontSize: dimension("{text.xl}", "Tamanho de fonte do título da linha do tempo de eventos."),
    lineHeight: dimension("1.75rem", "Altura de linha do título da linha do tempo de eventos.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/export-dialog.ts
var EXPORT_DIALOG_TOKENS = {
  title: {
    background: color("#f8fafc", "Fundo da faixa de título do documento de exportação."),
    color: color("#000", "Texto do título do documento de exportação."),
    fontWeight: fontWeight("700", "Peso da fonte do título do documento de exportação."),
    fontSize: dimension("1.25rem", "Tamanho de fonte do título do documento de exportação.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/faqs.ts
var FAQS_TOKENS = {
  fontSize: dimension("{text.md}", "Tamanho de fonte do painel de perguntas frequentes."),
  dimmer: {
    background: color("rgba(0, 0, 0, 0.35)", "Fundo escurecido atrás do painel de perguntas frequentes.")
  },
  panel: {
    width: dimension("550px", "Largura do painel de perguntas frequentes."),
    background: color("{color.surface.1}", "Fundo do painel de perguntas frequentes."),
    color: color("{color.fg.default}", "Texto do painel de perguntas frequentes."),
    shadow: shadow("0 2px 10px 0 rgba(0, 0, 0, 0.24)", "Sombra do painel de perguntas frequentes."),
    duration: duration("0.4s", "Duração do deslize de abrir e fechar o painel de perguntas frequentes."),
    padding: dimension("2rem", "Padding lateral e inferior do conteúdo do painel de perguntas frequentes.")
  },
  button: {
    size: dimension("52px", "Largura e altura do botão flutuante de ajuda."),
    background: color("{color.primary.default}", "Fundo do botão flutuante de ajuda."),
    color: color("{color.primary.contrast}", "Ícone do botão flutuante de ajuda."),
    radius: dimension("3px", "Raio do botão flutuante de ajuda."),
    shadow: shadow(
      "0 5px 5px -3px rgba(0, 0, 0, 0.2), 0 8px 10px 1px rgba(0, 0, 0, 0.14), 0 3px 14px 2px rgba(0, 0, 0, 0.12)",
      "Sombra do botão flutuante de ajuda."
    ),
    icon: {
      fontSize: dimension("26px", "Tamanho do ícone do botão flutuante de ajuda.")
    }
  },
  close: {
    size: dimension("25px", "Largura e altura do botão de fechar do painel de perguntas frequentes."),
    background: color("{color.primary.default}", "Fundo do botão de fechar do painel de perguntas frequentes."),
    color: color("{color.primary.contrast}", "Ícone do botão de fechar do painel de perguntas frequentes."),
    radius: dimension("50%", "Raio do botão de fechar do painel de perguntas frequentes."),
    icon: {
      fontSize: dimension("14px", "Tamanho do ícone do botão de fechar do painel de perguntas frequentes.")
    }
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

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/form.ts
var FORM_TOKENS = {
  field: {
    margin: dimension("0.5em", "Margem acima e abaixo de cada campo do formulário (espaço entre campos)."),
    fontSize: dimension("1em", "Tamanho de fonte do valor dos campos dentro do formulário, relativo à escala do formulário.")
  },
  groupTitle: {
    fontSize: dimension("1.3em", "Tamanho de fonte do título de grupo do formulário."),
    fontWeight: fontWeight("600", "Peso da fonte do título de grupo do formulário."),
    margin: dimension("0.6em", "Margem acima do título de grupo do formulário."),
    gap: dimension("0.2em", "Espaço entre o título de grupo e os campos do grupo.")
  },
  label: {
    fontSize: dimension("1em", "Tamanho de fonte do rótulo de campo, relativo à escala do formulário."),
    gap: dimension("0.25em", "Espaço entre o rótulo e o campo."),
    help: {
      color: color("#3b82f6", "Cor padrão do ícone de ajuda ao lado do rótulo (`withHelp`).")
    },
    warning: {
      color: color("#ef4444", "Cor padrão do ícone de aviso ao lado do rótulo (`withConditionalTooltip`).")
    }
  },
  error: {
    fontSize: dimension("0.8em", "Tamanho de fonte da mensagem de validação do campo."),
    color: color("red", "Cor da mensagem de validação do campo e da tabela obrigatória em diálogo.")
  },
  upload: {
    radius: dimension("5px", "Raio da caixa do campo de arquivo."),
    background: color("{input.background}", "Fundo da caixa do campo de arquivo."),
    borderColor: color("{input.borderColor}", "Borda da caixa do campo de arquivo."),
    icon: {
      color: color("{color.primary.default}", "Cor padrão do ícone de envio do campo de arquivo.")
    },
    link: {
      color: color("{color.primary.default}", 'Cor do texto clicável "escolha o arquivo" do campo de arquivo.'),
      disabled: {
        color: color("#6b7280", 'Cor do texto "escolha o arquivo" com o campo de arquivo desabilitado.')
      }
    }
  },
  checkbox: {
    label: {
      fontSize: dimension("0.875rem", "Tamanho de fonte do rótulo ao lado de um checkbox do formulário (avulso ou de grupo)."),
      lineHeight: dimension("1.25rem", "Altura de linha do rótulo ao lado de um checkbox do formulário.")
    }
  },
  contentMask: {
    color: color("{input.color}", "Texto do campo de conteúdo com variáveis (content mask)."),
    background: color("{input.background}", "Fundo do campo de conteúdo com variáveis."),
    borderColor: color("{color.line.default}", "Borda do campo de conteúdo com variáveis."),
    radius: dimension("2px", "Raio do campo de conteúdo com variáveis."),
    padding: dimension("0.5em", "Padding do campo de conteúdo com variáveis."),
    disabled: {
      color: color("{color.surface.3}", "Texto do campo de conteúdo com variáveis desabilitado.")
    },
    variable: {
      color: color("#22c55e", "Cor padrão das variáveis dentro do campo de conteúdo com variáveis."),
      fontWeight: fontWeight("700", "Peso da fonte das variáveis dentro do campo de conteúdo com variáveis.")
    }
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/gauge.ts
var GAUGE_TOKENS = {
  title: {
    fontSize: dimension("1.5rem", "Tamanho de fonte do título do medidor (estilo padrão do `SmzGaugeBuilder`)."),
    lineHeight: dimension("2rem", "Altura de linha do título do medidor."),
    fontWeight: fontWeight("700", "Peso de fonte do título do medidor.")
  },
  track: {
    stroke: color("#e6e6e6", "Cor do trilho do medidor (o arco de fundo), quando o app não define a cor de fundo.")
  },
  arc: {
    stroke: color("#000000", "Cor do arco de valor do medidor quando o app não define limites (`thresholds`).")
  },
  value: {
    fill: color("#333", "Cor do valor no centro do medidor.")
  },
  minMax: {
    fill: color("#333", "Cor dos valores mínimo e máximo nas pontas do medidor.")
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

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/info-date.ts
var INFO_DATE_TOKENS = {
  alert: {
    paddingX: dimension("10px", "Padding horizontal da etiqueta ao lado da data."),
    paddingY: dimension("2px", "Padding vertical da etiqueta ao lado da data."),
    radius: dimension("2px", "Raio da etiqueta ao lado da data."),
    fontSize: dimension("11px", "Tamanho de fonte da etiqueta ao lado da data."),
    due: {
      background: color("red", 'Fundo da etiqueta "ATRASADO" ao lado da data.'),
      color: color("#fff", 'Texto da etiqueta "ATRASADO" ao lado da data.')
    },
    new: {
      background: color("#03a9f4", 'Fundo da etiqueta "NOVO" ao lado da data.'),
      color: color("#fff", 'Texto da etiqueta "NOVO" ao lado da data.')
    }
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
    opacity: number("{opacity.disabled}", "Opacidade do campo de texto desabilitado."),
    background: color("{input.background}", "Fundo do campo de texto e da área de texto desabilitados."),
    color: color("{input.color}", "Texto do campo de texto e da área de texto desabilitados."),
    borderColor: color("{input.borderColor}", "Borda do campo de texto e da área de texto desabilitados.")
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
    opacity: number("{input.disabled.opacity}", "Opacidade do campo com máscara desabilitado."),
    background: color("{inputMask.background}", "Fundo do campo com máscara desabilitado."),
    color: color("{inputMask.color}", "Texto do campo com máscara desabilitado."),
    borderColor: color("{inputMask.borderColor}", "Borda do campo com máscara desabilitado.")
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
    opacity: number("{input.disabled.opacity}", "Opacidade do campo numérico desabilitado."),
    background: color("{inputNumber.background}", "Fundo do campo numérico desabilitado."),
    color: color("{inputNumber.color}", "Texto do campo numérico desabilitado."),
    borderColor: color("{inputNumber.borderColor}", "Borda do campo numérico desabilitado.")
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

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/layout.ts
var heading = (level, value) => ({
  fontSize: dimension(value, `Tamanho de fonte do título de nível ${level} (h${level}) no conteúdo da casca.`)
});
var LAYOUT_TOKENS = {
  root: {
    fontSize: token(
      "dimension",
      "{text.md}",
      "Tamanho de fonte da raiz do documento (`html`), a base de todo `rem` do app. Segue `text.md` por padrão; um app com raiz própria (por exemplo `14px`) a fixa aqui sem mexer em `text.md`. O valor do tema não passa pela conversão de `base.rootFontSize` e `base.scale` (sai como está); o padrão acompanha `text.md`, que passa.",
      { $unscaled: true }
    )
  },
  fontFamily: token("fontFamily", "'Lato', sans-serif", "Família de fonte da casca, aplicada em `body`."),
  lineHeight: number("1.2", "Altura de linha base da casca, aplicada em `body`; as peças com altura de linha própria não a herdam."),
  duration: duration("0.2s", "Duração do deslize da sidebar, da área principal e da topbar ao abrir e fechar o menu."),
  focus: {
    outlineColor: color("{color.focus}", "Cor do contorno de foco do logotipo e das ações da topbar."),
    ringWidth: dimension("2px", "Espessura do contorno de foco do logotipo e das ações da topbar."),
    shadow: shadow("none", "Sombra de foco do logotipo e das ações da topbar e, por dentro, dos itens do menu lateral.")
  },
  floating: {
    shadow: shadow(
      "0px 3px 5px rgba(0, 0, 0, 0.02), 0px 0px 2px rgba(0, 0, 0, 0.05), 0px 1px 4px rgba(0, 0, 0, 0.08)",
      "Sombra das partes flutuantes da casca: sidebar em modo overlay e menu móvel da topbar."
    )
  },
  mask: {
    background: color("rgb(0 0 0 / 0.4)", "Fundo da máscara que cobre o conteúdo com o menu móvel aberto.")
  },
  topbar: {
    height: dimension("4rem", "Altura da topbar; a área principal e a sidebar começam abaixo dela."),
    background: color("{color.surface.1}", "Fundo da topbar."),
    brand: {
      fontSize: dimension("1.5rem", "Tamanho de fonte do logotipo e do nome do app na topbar."),
      fontWeight: fontWeight("500", "Peso de fonte do logotipo e do nome do app na topbar."),
      color: color("{color.fg.default}", "Texto do logotipo e do nome do app na topbar."),
      radius: dimension("{radius.card}", "Raio do link do logotipo na topbar (aparece no contorno de foco)."),
      logo: {
        maxHeight: dimension("2.25rem", "Altura máxima da imagem do logotipo (`logoPath`) na topbar."),
        minHeight: dimension("2rem", "Altura mínima da imagem do logotipo (`logoPath`) na topbar.")
      }
    },
    title: {
      fontSize: dimension("1.25rem", "Tamanho de fonte do título da página na topbar."),
      fontWeight: fontWeight("500", "Peso de fonte do título da página na topbar."),
      color: color("{color.fg.default}", "Texto do título da página na topbar.")
    },
    separator: {
      borderColor: color("{color.line.default}", "Cor do separador vertical entre a marca e a navegação da topbar.")
    },
    action: {
      size: dimension("2.5rem", "Largura e altura de uma ação da topbar."),
      radius: dimension("50%", "Raio de uma ação da topbar."),
      color: color("{color.fg.default}", "Ícone de uma ação da topbar."),
      duration: duration("{duration.default}", "Duração da transição de fundo de uma ação da topbar."),
      hover: {
        background: color("{color.surface.3}", "Fundo de uma ação da topbar sob o ponteiro.")
      },
      icon: {
        fontSize: dimension("1.25rem", "Tamanho do ícone de uma ação da topbar.")
      },
      label: {
        fontSize: dimension("1rem", "Tamanho de fonte do rótulo de uma ação da topbar (visível só no menu móvel, onde o ícone usa o mesmo tamanho).")
      }
    },
    avatar: {
      radius: dimension("{radius.pill}", "Raio do avatar de perfil na topbar."),
      size: dimension("2rem", "Largura e altura do avatar de perfil na topbar.")
    },
    profile: {
      fontSize: dimension("{text.md}", "Tamanho de fonte da mensagem e do nome do usuário ao lado do perfil na topbar."),
      fontWeight: fontWeight("500", "Peso de fonte da mensagem e do nome do usuário ao lado do perfil na topbar."),
      color: color("{color.fg.default}", "Texto da mensagem e do nome do usuário ao lado do perfil na topbar, e a seta do perfil (`showCaret`)."),
      icon: {
        fontSize: dimension(
          "{layout.topbar.action.icon.fontSize}",
          "Tamanho do ícone de perfil na topbar. Segue o ícone das ações por padrão (o alternador de menu e as outras ações não mudam com ele)."
        )
      }
    }
  },
  sidebar: {
    width: dimension("20rem", "Largura da sidebar; no menu estático, a área principal recua essa largura mais a margem."),
    background: color("{color.surface.2}", "Fundo da sidebar."),
    radius: dimension("{radius.card}", "Raio da sidebar."),
    overlay: {
      borderColor: color("{color.line.default}", "Cor da borda direita da sidebar em modo overlay."),
      duration: duration("0.4s", "Duração do deslize da sidebar em modo overlay e no menu móvel.")
    },
    slim: {
      width: dimension("6rem", "Largura da sidebar no menu slim (só ícones); a área principal recua essa largura mais a margem.")
    },
    horizontal: {
      height: dimension("4rem", "Altura da barra do menu horizontal, abaixo da topbar; a área principal começa abaixo dela."),
      paddingX: dimension("2rem", "Espaçamento horizontal interno da barra do menu horizontal, antes do primeiro e depois do último grupo."),
      shadow: shadow("none", "Sombra da barra do menu horizontal.")
    }
  },
  menu: {
    group: {
      fontSize: dimension("0.857rem", "Tamanho de fonte do título de um grupo do menu lateral."),
      fontWeight: fontWeight("700", "Peso de fonte do título de um grupo do menu lateral."),
      color: color("{color.fg.default}", "Texto do título de um grupo do menu lateral.")
    },
    item: {
      color: color("{color.fg.default}", "Texto e ícone de um item do menu lateral."),
      radius: dimension("{radius.card}", "Raio de um item do menu lateral."),
      duration: duration("{duration.default}", "Duração das transições de um item do menu lateral (fundo, sombra e giro da seta)."),
      hover: {
        background: color("{color.surface.3}", "Fundo de um item do menu lateral sob o ponteiro.")
      },
      active: {
        color: color("{color.primary.default}", "Texto e ícone do item do menu lateral da rota ativa."),
        fontWeight: fontWeight("700", "Peso de fonte do item do menu lateral da rota ativa.")
      },
      toggler: {
        fontSize: dimension("75%", "Tamanho da seta de um item do menu lateral com submenu.")
      }
    },
    submenu: {
      radius: dimension("{radius.card}", "Raio da lista de um submenu do menu lateral.")
    },
    horizontal: {
      gap: dimension("0.5rem", "Espaço entre os grupos da raiz na barra do menu horizontal."),
      item: {
        paddingX: dimension("1rem", "Espaçamento horizontal interno de um grupo da raiz na barra do menu horizontal."),
        paddingY: dimension("0.75rem", "Espaçamento vertical interno de um grupo da raiz na barra do menu horizontal."),
        open: {
          color: color(
            "{layout.menu.item.color}",
            "Texto e ícone de um grupo da raiz com o painel aberto no menu horizontal. Segue a cor dos itens por padrão; o `new-athena` usava a cor da rota ativa (`{layout.menu.item.active.color}`). O grupo da rota ativa mantém a cor ativa."
          )
        },
        active: {
          background: color(
            "transparent",
            "Fundo do item ativo da raiz (grupo da rota ativa) na barra do menu horizontal. Sob o ponteiro vale o fundo de hover."
          ),
          indicator: {
            borderWidth: dimension(
              "0",
              "Espessura do indicador do item ativo da raiz no menu horizontal: traço na largura do item, encostado na base da barra. Sem indicador por padrão; o `new-athena` usava `2px`."
            ),
            borderColor: color("{layout.menu.item.active.color}", "Cor do indicador do item ativo da raiz no menu horizontal.")
          }
        }
      },
      submenu: {
        minWidth: dimension("15rem", "Largura mínima do painel de um grupo da raiz no menu horizontal.")
      }
    }
  },
  content: {
    maxWidth: dimension(
      "none",
      "Largura máxima do conteúdo das páginas (`.layout-main`), centralizado quando a área é mais larga. Padrão `none`: largura inteira em qualquer resolução. Com um valor (por exemplo `1504px`), vale em qualquer largura de tela, em todos os modos de menu e com o `contentPadding` por rota. Até a 21.11.0 o conteúdo tinha `1504px` fixos a partir de 1960px."
    )
  },
  footer: {
    background: color("transparent", "Fundo do rodapé. Transparente por padrão: o rodapé mostra o fundo da área principal."),
    paddingX: dimension("0", "Espaçamento horizontal interno do rodapé (entre a borda e o logotipo da esquerda e as imagens da direita)."),
    paddingY: dimension("1rem", "Espaçamento vertical interno do rodapé."),
    image: {
      minWidth: dimension("auto", "Largura mínima de cada imagem de `rightSideImages`. Com `0`, as imagens encolhem em vez de passar da borda do rodapé quando falta espaço.")
    },
    borderColor: color("{color.line.default}", "Cor da linha superior do rodapé."),
    fontSize: dimension("{text.md}", "Tamanho de fonte da versão e do copyright no rodapé."),
    fontWeight: fontWeight("500", "Peso de fonte da versão e do copyright no rodapé.")
  },
  paragraph: {
    lineHeight: number("{text.leading}", "Altura de linha dos parágrafos (`p`) no conteúdo da casca.")
  },
  heading: {
    fontWeight: fontWeight("700", "Peso de fonte dos títulos (h1 a h6) no conteúdo da casca."),
    lineHeight: number("{text.leading}", "Altura de linha dos títulos (h1 a h6) no conteúdo da casca."),
    color: color("{color.fg.default}", "Texto dos títulos (h1 a h6) no conteúdo da casca."),
    h1: heading(1, "2.5rem"),
    h2: heading(2, "2rem"),
    h3: heading(3, "1.75rem"),
    h4: heading(4, "1.5rem"),
    h5: heading(5, "1.25rem"),
    h6: heading(6, "1rem")
  },
  mark: {
    background: color("#fff8e1", "Fundo de texto marcado (`mark`) no conteúdo da casca.")
  },
  blockquote: {
    borderColor: color("#90a4ae", "Cor da barra lateral de uma citação (`blockquote`) no conteúdo da casca.")
  },
  card: {
    background: color("{color.surface.1}", "Fundo do cartão de conteúdo (`.card`) da casca."),
    radius: dimension("{radius.card}", "Raio do cartão de conteúdo (`.card`) da casca.")
  },
  preloader: {
    background: color("#edf1f5", "Fundo da tela de pré-carregamento do app."),
    color: color("{color.primary.default}", "Cor dos anéis da tela de pré-carregamento."),
    radius: dimension("50%", "Raio dos anéis da tela de pré-carregamento."),
    borderWidth: dimension("1em", "Espessura dos anéis da tela de pré-carregamento."),
    overlay: {
      background: color(
        "rgb(0 0 0 / 0.5)",
        "Fundo do loader da casca (`app-loader`) depois da carga inicial (carregamento global do core ou `show()`): camada translúcida sobre a página, que segue bloqueando cliques. Na carga inicial vale `layout.preloader.background`."
      )
    },
    box: {
      background: color("{color.surface.1}", "Fundo da caixa do loader da casca (`app-loader`)."),
      borderColor: color("{color.line.default}", "Cor da borda da caixa do loader da casca."),
      radius: dimension("{radius.pill}", "Raio da caixa do loader da casca."),
      shadow: shadow("{shadow.overlay}", "Sombra da caixa do loader da casca.")
    },
    spinner: {
      background: color("{color.primary.default}", "Fundo do círculo do indicador (`cube` ou `square`) do loader da casca."),
      color: color("{color.primary.contrast}", "Cor dos cubos e do quadrado do indicador do loader da casca."),
      radius: dimension("{radius.pill}", "Raio do círculo do indicador do loader da casca.")
    },
    title: {
      fontSize: dimension("{text.xl}", "Tamanho de fonte do título do loader da casca."),
      fontWeight: fontWeight("700", "Peso de fonte do título do loader da casca."),
      color: color("{color.fg.default}", "Texto do título do loader da casca.")
    },
    message: {
      fontSize: dimension("{text.md}", "Tamanho de fonte da mensagem do loader da casca."),
      color: color("{color.fg.muted}", "Texto da mensagem do loader da casca.")
    }
  },
  assistance: {
    button: {
      size: dimension("3.5rem", "Largura e altura do botão flutuante da assistência."),
      background: color("{color.primary.default}", "Fundo do botão flutuante da assistência."),
      color: color("{color.primary.contrast}", "Ícone do botão flutuante da assistência."),
      radius: dimension("{radius.pill}", "Raio do botão flutuante da assistência."),
      shadow: shadow("{shadow.overlay}", "Sombra do botão flutuante da assistência."),
      icon: {
        fontSize: dimension("1.5rem", "Tamanho do ícone do botão flutuante da assistência.")
      }
    }
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/layout-errors.ts
var LAYOUT_ERRORS_TOKENS = {
  background: color("{color.surface.0}", "Fundo do painel de texto das páginas de erro."),
  color: color("{color.fg.default}", "Texto das páginas de erro."),
  title: {
    fontSize: dimension("5em", "Tamanho de fonte do destaque das páginas de erro: o título, ou o código na página não encontrada."),
    fontWeight: fontWeight("700", "Peso de fonte do destaque das páginas de erro.")
  },
  accent: {
    width: dimension("30%", "Largura da barra de destaque abaixo do título das páginas de erro."),
    borderWidth: dimension("4px", "Espessura da barra de destaque das páginas de erro."),
    borderColor: color("#f44336", "Cor da barra de destaque das páginas de erro."),
    radius: dimension("0.25rem", "Raio da barra de destaque das páginas de erro."),
    margin: dimension("2em", "Espaço abaixo da barra de destaque das páginas de erro.")
  },
  subtitle: {
    fontSize: dimension("1.4em", "Tamanho de fonte da mensagem das páginas de erro e de acesso, e do título da página não encontrada."),
    fontWeight: fontWeight("500", "Peso de fonte da mensagem das páginas de erro e de acesso, e do título da página não encontrada."),
    margin: dimension("2em", "Espaço abaixo da mensagem das páginas de erro e de acesso.")
  },
  text: {
    fontSize: dimension("1rem", "Tamanho de fonte da mensagem da página não encontrada."),
    fontWeight: fontWeight("500", "Peso de fonte da mensagem da página não encontrada.")
  },
  link: {
    borderColor: color("{color.line.default}", "Cor da linha entre os atalhos da página não encontrada."),
    fontSize: dimension("1.25rem", "Tamanho de fonte do título e da descrição de um atalho da página não encontrada, em telas largas."),
    fontWeight: fontWeight("500", "Peso de fonte do título de um atalho da página não encontrada."),
    description: {
      color: color("{color.fg.muted}", "Texto da descrição de um atalho da página não encontrada.")
    },
    icon: {
      borderColor: color("{color.primary.default}", "Cor da borda da caixa do ícone de um atalho da página não encontrada."),
      color: color("{color.primary.default}", "Ícone de um atalho da página não encontrada."),
      radius: dimension("0.5rem", "Raio da caixa do ícone de um atalho da página não encontrada."),
      fontSize: dimension("1.5rem", "Tamanho do ícone de um atalho da página não encontrada.")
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

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/login.ts
var LOGIN_TOKENS = {
  page: {
    background: color("{color.primary.default}", "Fundo da tela de login, atrás do cartão.")
  },
  card: {
    background: color("{color.surface.2}", "Fundo do cartão de login (logo, formulário e botões)."),
    maxWidth: dimension("28rem", "Largura máxima do cartão de login a partir do ponto de quebra `md` (abaixo dele o cartão ocupa a largura toda).")
  },
  logo: {
    width: dimension("40%", "Largura do logo do cartão de login no tamanho padrão do builder (o antigo `medium`); `setLogoSize()` troca pela classe do tamanho escolhido.")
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

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/messages.ts
var TAG_TONE = {
  primary: { background: alpha("{color.primary.default}", 12), color: "{message.primary.color}" },
  secondary: { background: "{message.secondary.background}", color: "{message.secondary.color}" },
  danger: { background: alpha("{color.danger.default}", 12), color: "{color.danger.active}" },
  success: { background: alpha("{color.success.default}", 12), color: "{color.success.active}" },
  warning: { background: alpha("{color.warning.default}", 16), color: "{color.warning.active}" }
};
var MESSAGES_TOKENS = {
  tag: {
    gap: dimension("{message.gap}", "Espaço entre o ícone e o texto da mensagem em linha."),
    paddingX: dimension("{message.paddingX}", "Padding horizontal da mensagem em linha."),
    paddingY: dimension("{message.paddingY}", "Padding vertical da mensagem em linha."),
    radius: dimension("{message.radius}", "Raio da mensagem em linha."),
    fontSize: dimension("{message.fontSize}", "Tamanho de fonte da mensagem em linha."),
    ...bySeverity((name, label) => ({
      background: color(TAG_TONE[name].background, `Fundo da mensagem em linha ${label}.`),
      color: color(TAG_TONE[name].color, `Texto e ícone da mensagem em linha ${label}.`)
    }))
  },
  block: {
    background: color("#F8F8F9", "Fundo do bloco de mensagem com ícone."),
    color: color("rgba(0, 0, 0, 0.87)", "Texto e ícone do bloco de mensagem com ícone."),
    borderColor: color("rgba(34, 36, 38, 0.22)", "Contorno do bloco de mensagem com ícone."),
    radius: dimension("0.28571429rem", "Raio do bloco de mensagem com ícone."),
    paddingX: dimension("1.5em", "Padding horizontal do bloco de mensagem com ícone."),
    paddingY: dimension("1em", "Padding vertical do bloco de mensagem com ícone."),
    fontSize: dimension("1em", "Tamanho de fonte do bloco de mensagem com ícone."),
    lineHeight: dimension("1.4285em", "Altura de linha do bloco de mensagem com ícone."),
    header: {
      fontSize: dimension("1.14285714em", "Tamanho de fonte do título do bloco de mensagem com ícone."),
      fontWeight: fontWeight("700", "Peso da fonte do título do bloco de mensagem com ícone."),
      fontFamily: token("fontFamily", "'Lato', 'Helvetica Neue', Arial, Helvetica, sans-serif", "Família de fonte do título do bloco de mensagem com ícone.")
    },
    text: {
      opacity: number("0.85", "Opacidade do comentário do bloco de mensagem com ícone.")
    },
    icon: {
      fontSize: dimension("3em", "Tamanho do ícone do bloco de mensagem com ícone."),
      opacity: number("0.8", "Opacidade do ícone do bloco de mensagem com ícone."),
      margin: dimension("0.6em", "Espaço entre o ícone e o conteúdo do bloco de mensagem com ícone.")
    }
  }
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
      opacity: number("{input.disabled.opacity}", "Opacidade do campo do multi-select desabilitado."),
      background: color("{multiSelect.trigger.background}", "Fundo do campo do multi-select desabilitado."),
      color: color("{multiSelect.trigger.color}", "Texto do campo do multi-select desabilitado."),
      borderColor: color("{multiSelect.trigger.borderColor}", "Borda do campo do multi-select desabilitado.")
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

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/notifications.ts
var NOTIFICATIONS_TOKENS = {
  bell: {
    color: color("{color.fg.muted}", "Cor do sino de notificações."),
    fontSize: dimension("1.6rem", "Tamanho do sino de notificações."),
    lineHeight: dimension("1.6rem", "Altura de linha do sino de notificações.")
  },
  title: {
    fontSize: dimension("1.2rem", "Tamanho de fonte do título da lista de notificações.")
  },
  action: {
    color: color("#6b7280", "Cor dos ícones de ação (arquivar, navegar, excluir) de uma notificação sob o ponteiro.")
  },
  item: {
    height: dimension("90px", "Altura mínima de uma notificação."),
    title: {
      fontWeight: fontWeight("500", "Peso da fonte do título de uma notificação já vista."),
      unread: {
        fontWeight: fontWeight("800", "Peso da fonte do título de uma notificação nova ou apenas notificada.")
      }
    },
    tag: {
      radius: dimension("0.25rem", 'Raio da etiqueta "NOVO" da notificação.'),
      background: color("#3b82f6", 'Fundo da etiqueta "NOVO" da notificação.'),
      color: color("#ffffff", 'Texto da etiqueta "NOVO" da notificação.'),
      paddingX: dimension("0.25rem", 'Padding horizontal da etiqueta "NOVO" da notificação.'),
      paddingY: dimension("0.125rem", 'Padding vertical da etiqueta "NOVO" da notificação.'),
      fontSize: dimension("{text.xs}", 'Tamanho de fonte da etiqueta "NOVO" da notificação.'),
      lineHeight: dimension("1rem", 'Altura de linha da etiqueta "NOVO" da notificação.')
    },
    body: {
      fontSize: dimension("{text.md}", "Tamanho de fonte do corpo da notificação."),
      lineHeight: dimension("1.25rem", "Altura de linha do corpo da notificação."),
      unread: {
        fontWeight: fontWeight("700", "Peso da fonte do corpo de uma notificação nova ou apenas notificada.")
      }
    },
    date: {
      fontSize: dimension("{text.xs}", "Tamanho de fonte da data da notificação."),
      lineHeight: dimension("1rem", "Altura de linha da data da notificação.")
    },
    indicator: {
      width: dimension("5px", "Largura da faixa lateral que marca o tipo da notificação."),
      success: {
        color: color("#689F38", "Faixa lateral da notificação de sucesso.")
      },
      info: {
        color: color("#2196F3", "Faixa lateral da notificação informativa.")
      },
      warning: {
        color: color("#FBC02D", "Faixa lateral da notificação de alerta.")
      },
      danger: {
        color: color("#D32F2F", "Faixa lateral da notificação de perigo.")
      },
      help: {
        color: color("#9C27B0", "Faixa lateral da notificação de ajuda.")
      }
    }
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
    opacity: number("{input.disabled.opacity}", "Opacidade do campo de senha desabilitado."),
    background: color("{password.background}", "Fundo do campo de senha desabilitado."),
    color: color("{password.color}", "Texto do campo de senha desabilitado."),
    borderColor: color("{password.borderColor}", "Borda do campo de senha desabilitado.")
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

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/order-list.ts
var ORDER_LIST_TOKENS = {
  gap: dimension("0.75rem", "Espaço entre os botões de ordem e a lista do order-list."),
  fontSize: dimension("{text.md}", "Tamanho de fonte do order-list."),
  color: color("{color.fg.default}", "Texto do order-list."),
  disabled: {
    opacity: number("{opacity.disabled}", "Opacidade do order-list desabilitado.")
  },
  list: {
    radius: dimension("{radius.control}", "Raio da lista do order-list."),
    background: color("{color.surface.1}", "Fundo da lista do order-list."),
    borderColor: color("{color.line.default}", "Borda da lista do order-list.")
  },
  header: {
    paddingX: dimension("0.75rem", "Padding horizontal do cabeçalho do order-list."),
    paddingY: dimension("0.5rem", "Padding vertical do cabeçalho do order-list."),
    fontWeight: fontWeight("500", "Peso da fonte do cabeçalho do order-list."),
    background: color("{color.surface.3}", "Fundo do cabeçalho do order-list."),
    borderColor: color("{color.line.default}", "Divisor abaixo do cabeçalho do order-list.")
  },
  items: {
    padding: dimension("0.25rem", "Padding da área de itens do order-list.")
  },
  item: {
    radius: dimension("{radius.control}", "Raio do item do order-list."),
    paddingX: dimension("0.75rem", "Padding horizontal do item do order-list."),
    paddingY: dimension("0.5rem", "Padding vertical do item do order-list."),
    hover: {
      background: color("{color.surface.3}", "Fundo do item do order-list sob o ponteiro.")
    },
    selected: {
      background: color(alpha("{color.primary.default}", 10), "Fundo do item selecionado do order-list."),
      color: color("{color.primary.default}", "Texto do item selecionado do order-list.")
    },
    focus: {
      ringColor: color("{color.focus}", "Anel de foco do item do order-list.")
    }
  },
  controls: {
    gap: dimension("0.5rem", "Espaço entre os botões de ordem do order-list.")
  },
  button: {
    height: dimension("2rem", "Altura do botão de ordem do order-list."),
    width: dimension("2.5rem", "Largura do botão de ordem do order-list."),
    radius: dimension("{radius.control}", "Raio do botão de ordem do order-list."),
    color: color("{color.fg.default}", "Seta do botão de ordem do order-list."),
    borderColor: color("{color.line.strong}", "Borda do botão de ordem do order-list."),
    hover: {
      background: color("{color.surface.3}", "Fundo do botão de ordem do order-list sob o ponteiro.")
    },
    focus: {
      ringColor: color("{color.focus}", "Anel de foco do botão de ordem do order-list.")
    },
    disabled: {
      opacity: number("0.4", "Opacidade do botão de ordem desabilitado do order-list.")
    }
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
    borderWidth: dimension("1px", "Espessura da borda do círculo do radio."),
    duration: duration("{duration.default}", "Duração da transição de cor do círculo do radio."),
    checked: {
      background: color("transparent", "Fundo do círculo do radio selecionado (atrás do ponto). Transparente por padrão."),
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
      opacity: number("{input.disabled.opacity}", "Opacidade do campo do select desabilitado."),
      background: color("{select.trigger.background}", "Fundo do campo do select desabilitado."),
      color: color("{select.trigger.color}", "Texto do campo do select desabilitado."),
      borderColor: color("{select.trigger.borderColor}", "Borda do campo do select desabilitado.")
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

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/svg.ts
var SVG_TOKENS = {
  tooltip: {
    icon: {
      color: color("#bfdbfe", "Cor do ícone da dica de um elemento do desenho."),
      fontSize: dimension("1.5rem", "Tamanho do ícone da dica de um elemento do desenho."),
      lineHeight: dimension("2rem", "Altura de linha do ícone da dica de um elemento do desenho.")
    }
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/table.ts
var TABLE_TOKENS = {
  background: color("{color.surface.1}", "Fundo da tabela."),
  color: color("{color.fg.default}", "Texto da tabela."),
  fontSize: dimension("{text.md}", "Tamanho de fonte da tabela."),
  caption: {
    paddingX: dimension("1rem", "Padding horizontal do caption (faixa do título e das ações) e do rodapé de resumo da tabela."),
    paddingY: dimension("0.75rem", "Padding vertical do caption e do rodapé de resumo da tabela."),
    fontSize: dimension("{table.fontSize}", "Tamanho de fonte do caption (título) e do rodapé de resumo da tabela."),
    fontWeight: fontWeight("400", "Peso de fonte do caption (título) e do rodapé de resumo da tabela."),
    background: color("{color.surface.1}", "Fundo do caption e do rodapé de resumo da tabela."),
    color: color("{color.fg.default}", "Texto do caption (título) e do rodapé de resumo da tabela."),
    borderColor: color("{color.line.default}", "Divisor entre o caption (ou o rodapé de resumo) e a tabela.")
  },
  header: {
    paddingX: dimension("1rem", "Padding horizontal da célula de cabeçalho e da célula de rodapé da tabela."),
    paddingY: dimension("0.75rem", "Padding vertical da célula de cabeçalho e da célula de rodapé da tabela."),
    fontWeight: fontWeight("600", "Peso da fonte da célula de cabeçalho e da célula de rodapé da tabela."),
    background: color("{color.surface.1}", "Fundo do cabeçalho da tabela."),
    color: color("{color.fg.default}", "Texto do cabeçalho da tabela."),
    borderColor: color("{color.line.default}", "Divisor abaixo do cabeçalho da tabela."),
    hover: {
      background: color("{color.surface.3}", "Fundo do cabeçalho de coluna ordenável sob o ponteiro.")
    },
    focus: {
      outlineColor: color("{color.focus}", "Contorno de foco do cabeçalho de coluna ordenável.")
    },
    sorted: {
      background: color(alpha("{color.primary.default}", 10), "Fundo do cabeçalho da coluna que ordena a tabela."),
      color: color("{color.primary.default}", "Texto do cabeçalho da coluna que ordena a tabela.")
    }
  },
  row: {
    background: color("{color.surface.1}", "Fundo da linha da tabela."),
    color: color("{color.fg.default}", "Texto da linha da tabela."),
    odd: {
      background: color("{table.row.background}", "Fundo da linha ímpar da tabela listrada.")
    },
    even: {
      background: color(alpha("{color.surface.3}", 50), "Fundo da linha par da tabela listrada.")
    },
    hover: {
      background: color("{color.surface.3}", "Fundo da linha da tabela sob o ponteiro.")
    },
    selected: {
      background: color(alpha("{color.primary.default}", 12), "Fundo da linha selecionada da tabela."),
      color: color("{color.fg.default}", "Texto da linha selecionada da tabela.")
    }
  },
  cell: {
    paddingX: dimension("1rem", "Padding horizontal da célula da tabela."),
    paddingY: dimension("0.75rem", "Padding vertical da célula da tabela."),
    borderColor: color("{color.line.default}", "Divisor abaixo de cada linha da tabela.")
  },
  footer: {
    fontWeight: fontWeight("700", "Peso da fonte do valor da célula de rodapé (subtotal) da tabela."),
    background: color("{color.surface.1}", "Fundo do rodapé de colunas da tabela."),
    color: color("{color.fg.default}", "Texto do rodapé de colunas da tabela."),
    borderColor: color("{color.line.default}", "Divisor acima do rodapé de colunas da tabela.")
  },
  gridlines: {
    borderColor: color("{color.line.default}", "Linhas de grade da tabela (estilo com grade).")
  },
  sm: {
    padding: dimension("0.5rem", "Padding das células (cabeçalho, corpo e rodapé) da tabela pequena e extra pequena.")
  },
  xs: {
    fontSize: dimension("0.8rem", "Tamanho de fonte do caption, do cabeçalho, das células e dos rodapés da tabela extra pequena.")
  },
  lg: {
    paddingX: dimension("1.25rem", "Padding horizontal das células (cabeçalho, corpo e rodapé) da tabela grande."),
    paddingY: dimension("1.1rem", "Padding vertical das células (cabeçalho, corpo e rodapé) da tabela grande.")
  },
  loading: {
    background: color(alpha("{color.surface.1}", 60), "Véu sobre a tabela em carregamento."),
    color: color("{color.primary.default}", "Ícone de carregamento da tabela.")
  },
  checkbox: {
    size: dimension("1.25rem", "Lado da caixa de seleção de linha (checkbox e radio) da tabela."),
    radius: dimension("0.3rem", "Raio do checkbox de seleção de linha da tabela."),
    background: color("{color.surface.1}", "Fundo da caixa de seleção de linha desmarcada da tabela."),
    borderColor: color("{color.line.strong}", "Borda da caixa de seleção de linha desmarcada da tabela."),
    icon: {
      fontSize: dimension("0.7rem", "Tamanho do ícone do checkbox de seleção de linha da tabela.")
    },
    checked: {
      background: color("{color.primary.default}", "Fundo da caixa de seleção de linha marcada da tabela."),
      borderColor: color("{color.primary.default}", "Borda da caixa de seleção de linha marcada da tabela."),
      color: color("{color.primary.contrast}", "Ícone do checkbox e ponto do radio de seleção de linha marcados.")
    },
    focus: {
      ringColor: color(alpha("{color.focus}", 45), "Anel de foco da caixa de seleção de linha da tabela.")
    },
    disabled: {
      opacity: number("{opacity.disabled}", "Opacidade da caixa de seleção de linha não selecionável.")
    }
  },
  radio: {
    radius: dimension("{radius.pill}", "Raio do radio de seleção de linha da tabela."),
    icon: {
      size: dimension("0.5rem", "Diâmetro do ponto do radio de seleção de linha marcado.")
    }
  },
  filter: {
    button: {
      size: dimension("2rem", "Lado dos botões de filtro de coluna (abrir e limpar) da tabela."),
      radius: dimension("{radius.pill}", "Raio dos botões de filtro de coluna da tabela."),
      color: color("{color.fg.muted}", "Ícone dos botões de filtro de coluna da tabela."),
      hover: {
        background: color("{color.surface.3}", "Fundo do botão de filtro de coluna sob o ponteiro."),
        color: color("{color.fg.default}", "Ícone do botão de filtro de coluna sob o ponteiro.")
      }
    },
    panel: {
      minWidth: dimension("14rem", "Largura mínima do painel de filtro de coluna da tabela."),
      padding: dimension("0.5rem", "Padding do painel de filtro de coluna da tabela."),
      radius: dimension("{radius.overlay}", "Raio do painel de filtro de coluna da tabela."),
      fontSize: dimension("{text.md}", "Tamanho de fonte do painel de filtro de coluna da tabela."),
      background: color("{color.surface.2}", "Fundo do painel de filtro de coluna da tabela."),
      color: color("{color.fg.default}", "Texto do painel de filtro de coluna da tabela."),
      borderColor: color("{color.line.default}", "Borda do painel de filtro de coluna e divisor acima dos seus botões."),
      shadow: shadow("{shadow.overlay}", "Sombra do painel de filtro de coluna da tabela.")
    }
  },
  paginator: {
    background: color("transparent", "Fundo do paginador da tabela. Transparente por padrão: mostra o fundo atrás da tabela."),
    borderColor: color("{color.line.default}", "Cor da linha sob o paginador da tabela (aparece com `table.paginator.borderWidth`)."),
    borderWidth: dimension("0", "Espessura da linha sob o paginador da tabela. Sem linha por padrão."),
    paddingX: dimension("0", "Padding horizontal do paginador da tabela."),
    paddingY: dimension("0.5rem", "Padding vertical do paginador da tabela."),
    color: color("{color.fg.default}", "Texto do paginador da tabela."),
    page: {
      current: {
        background: color(alpha("{color.primary.default}", 10), "Fundo do botão da página atual no paginador da tabela."),
        color: color("{color.primary.default}", "Texto do botão da página atual no paginador da tabela."),
        fontWeight: fontWeight("500", "Peso da fonte do botão da página atual no paginador da tabela.")
      }
    }
  },
  rowMenu: {
    height: dimension("{button.sm.height}", 'Altura do botão "…" do menu de linha nos tamanhos `small` e `extra-small` da tabela.'),
    color: color("{color.fg.default}", 'Ícone do botão "…" do menu de linha nos tamanhos `small` e `extra-small` da tabela.')
  },
  newTag: {
    radius: dimension("0.25rem", "Raio da etiqueta de item novo na coluna de expansão da tabela."),
    background: color("#22d3ee", "Fundo da etiqueta de item novo na coluna de expansão da tabela."),
    color: color("#ffffff", "Texto da etiqueta de item novo na coluna de expansão da tabela.")
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/tabs.ts
var TABS_TOKENS = {
  color: color("{color.fg.default}", "Texto das abas e dos seus painéis."),
  list: {
    borderColor: color("{color.line.default}", "Linha abaixo da lista de abas."),
    background: color("transparent", "Fundo da lista de abas.")
  },
  tab: {
    gap: dimension("0.5rem", "Espaço entre o ícone e o rótulo da aba."),
    paddingX: dimension("1rem", "Padding horizontal da aba."),
    paddingY: dimension("0.75rem", "Padding vertical da aba."),
    fontSize: dimension("{text.md}", "Tamanho de fonte da aba."),
    fontWeight: fontWeight("500", "Peso da fonte da aba."),
    color: color("{color.fg.muted}", "Texto da aba inativa."),
    borderColor: color("transparent", "Linha sob a aba inativa."),
    borderWidth: dimension("2px", "Espessura da linha sob a aba (a barra da aba ativa)."),
    background: color("transparent", "Fundo da aba inativa."),
    duration: duration("{duration.default}", "Duração da transição de cor da aba."),
    hover: {
      color: color("{color.fg.default}", "Texto da aba inativa sob o ponteiro."),
      background: color("transparent", "Fundo da aba inativa sob o ponteiro.")
    },
    active: {
      color: color("{color.primary.default}", "Texto da aba ativa."),
      borderColor: color("{color.primary.default}", "Linha sob a aba ativa."),
      background: color("transparent", "Fundo da aba ativa.")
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

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/theme-editor.ts
var THEME_EDITOR_TOKENS = {
  zIndex: number("900", "Camada (z-index) do painel do editor de tema, abaixo dos overlays do kit."),
  width: dimension("26.875rem", "Largura do painel do editor de tema ancorado à direita."),
  background: color("{color.surface.1}", "Fundo do painel do editor de tema."),
  color: color("{color.fg.default}", "Texto do painel do editor de tema."),
  borderColor: color("{color.line.strong}", "Borda entre o painel do editor de tema e o app."),
  sheet: {
    height: dimension("66vh", "Altura do painel do editor de tema quando vira folha inferior (tela estreita)."),
    shadow: shadow("{shadow.overlay}", "Sombra do painel do editor de tema como folha inferior, sobre o app.")
  },
  header: {
    paddingX: dimension("0.875rem", "Espaço horizontal interno do cabeçalho do editor de tema."),
    paddingY: dimension("0.625rem", "Espaço vertical interno do cabeçalho do editor de tema."),
    gap: dimension("0.375rem", "Espaço entre o título, o estado do rascunho e as ações do cabeçalho do editor de tema."),
    borderColor: color("{color.line.default}", "Linha sob o cabeçalho do editor de tema.")
  },
  title: {
    fontSize: dimension("{text.lg}", "Tamanho da fonte do título do editor de tema."),
    fontWeight: fontWeight("600", "Peso da fonte do título do editor de tema.")
  },
  status: {
    gap: dimension("0.375rem", "Espaço entre o marcador e o texto do estado do rascunho."),
    fontSize: dimension("{text.xs}", "Tamanho da fonte do estado do rascunho no cabeçalho do editor de tema."),
    fontWeight: fontWeight("500", "Peso da fonte do estado do rascunho."),
    color: color("{color.fg.muted}", "Texto do estado do rascunho.")
  },
  statusDot: {
    size: dimension("0.5rem", "Diâmetro do marcador do estado do rascunho."),
    radius: dimension("{radius.pill}", "Raio do marcador do estado do rascunho."),
    background: color("{color.fg.subtle}", "Marcador do estado do rascunho quando não há alterações."),
    draft: {
      background: color("{color.warning.default}", "Marcador do estado do rascunho com alterações ainda não gravadas no arquivo de tema.")
    },
    saved: {
      background: color("{color.success.default}", "Marcador do estado do rascunho quando as alterações já foram gravadas no arquivo de tema.")
    }
  },
  body: {
    paddingX: dimension("0.875rem", "Espaço horizontal interno do corpo (aba ativa) do editor de tema."),
    paddingY: dimension("0.75rem", "Espaço vertical interno do corpo do editor de tema."),
    gap: dimension("0.75rem", "Espaço entre os blocos do corpo do editor de tema.")
  },
  launcherBadge: {
    background: color("{color.warning.default}", "Fundo do selo DEV do botão que abre o editor de tema."),
    color: color("{color.warning.contrast}", "Texto do selo DEV do botão que abre o editor de tema."),
    fontSize: dimension("0.5625rem", "Tamanho da fonte do selo DEV do botão que abre o editor de tema."),
    fontWeight: fontWeight("700", "Peso da fonte do selo DEV do botão que abre o editor de tema."),
    radius: dimension("{radius.pill}", "Raio do selo DEV do botão que abre o editor de tema."),
    paddingX: dimension("0.25rem", "Espaço horizontal interno do selo DEV do botão que abre o editor de tema.")
  },
  // Tab "Tokens": token tree, search and per-type controls.
  tree: {
    layer: {
      borderColor: color("{color.line.default}", "Borda do bloco de cada camada (primitivos, semânticos, componentes) na árvore de tokens do editor de tema."),
      radius: dimension("{radius.control}", "Raio do bloco de cada camada na árvore de tokens do editor de tema."),
      fontWeight: fontWeight("600", "Peso da fonte do nome da camada na árvore de tokens do editor de tema.")
    },
    node: {
      radius: dimension("0.375rem", "Raio do cabeçalho de grupo e da linha de token na árvore do editor de tema."),
      hover: {
        background: color("{color.surface.3}", "Fundo do cabeçalho de grupo sob o ponteiro na árvore de tokens do editor de tema.")
      }
    },
    branch: {
      borderColor: color("{color.line.default}", "Linha-guia à esquerda dos filhos de um grupo aberto na árvore de tokens do editor de tema.")
    },
    count: {
      background: color("{color.surface.3}", "Fundo do contador de tokens de um grupo na árvore do editor de tema."),
      color: color("{color.fg.muted}", "Texto do contador de tokens de um grupo na árvore do editor de tema."),
      radius: dimension("0.5rem", "Raio do contador de tokens de um grupo na árvore do editor de tema.")
    },
    changed: {
      color: color("{color.warning.active}", 'Texto do aviso "N alterados" de um grupo na árvore de tokens do editor de tema.'),
      fontWeight: fontWeight("600", 'Peso da fonte do aviso "N alterados" de um grupo na árvore de tokens do editor de tema.')
    },
    row: {
      hover: {
        background: color("{color.surface.3}", "Fundo da linha de token sob o ponteiro na árvore do editor de tema.")
      },
      selected: {
        background: color(alpha("{color.primary.default}", 9), "Fundo da linha do token selecionado (controle aberto) na árvore do editor de tema.")
      }
    },
    marker: {
      size: dimension("0.5rem", "Diâmetro do marcador de token alterado na árvore do editor de tema."),
      radius: dimension("{radius.pill}", "Raio do marcador de token alterado na árvore do editor de tema."),
      background: color("{color.warning.default}", "Cor do marcador de token alterado na árvore do editor de tema.")
    }
  },
  search: {
    mark: {
      background: color(alpha("{color.warning.default}", 45), "Realce do trecho que casou com a busca de tokens do editor de tema."),
      radius: dimension("0.125rem", "Raio do realce do trecho que casou com a busca de tokens do editor de tema.")
    },
    summary: {
      fontWeight: fontWeight("600", "Peso da fonte do resumo dos resultados da busca de tokens do editor de tema.")
    }
  },
  control: {
    background: color("{color.surface.0}", "Fundo do cartão de edição do token selecionado no editor de tema."),
    borderColor: color("{color.line.strong}", "Borda do cartão de edição do token selecionado no editor de tema."),
    radius: dimension("{radius.control}", "Raio do cartão de edição do token selecionado no editor de tema."),
    padding: dimension("0.75rem", "Espaço interno do cartão de edição do token selecionado no editor de tema."),
    gap: dimension("0.625rem", "Espaço entre os blocos do cartão de edição do token selecionado no editor de tema."),
    path: {
      fontWeight: fontWeight("600", "Peso da fonte do caminho do token no cartão de edição do editor de tema.")
    },
    preview: {
      background: color("{color.surface.1}", "Fundo da amostra (raio, borda, sombra, tipografia) nos controles do editor de tema."),
      borderColor: color("{color.line.default}", "Borda da amostra de sombra e de tipografia nos controles do editor de tema."),
      radius: dimension("{radius.control}", "Raio da amostra de sombra e de tipografia nos controles do editor de tema."),
      accent: {
        borderColor: color("{color.primary.default}", "Borda da amostra de raio e de largura de borda nos controles do editor de tema.")
      }
    },
    track: {
      background: color("{color.surface.3}", "Trilho da amostra de duração nos controles do editor de tema."),
      radius: dimension("{radius.pill}", "Raio do trilho e do marcador da amostra de duração nos controles do editor de tema.")
    },
    thumb: {
      background: color("{color.primary.default}", "Marcador que percorre o trilho da amostra de duração nos controles do editor de tema.")
    }
  },
  swatch: {
    size: dimension("1.125rem", "Lado da amostra de valor na linha de token do editor de tema."),
    radius: dimension("0.25rem", "Raio da amostra de valor na linha de token do editor de tema."),
    borderColor: color("{color.line.strong}", "Borda da amostra de valor na linha de token e da amostra grande de cor do editor de tema."),
    large: {
      height: dimension("2.75rem", "Altura da amostra grande de cor no controle de cor do editor de tema."),
      radius: dimension("{radius.control}", "Raio da amostra grande de cor no controle de cor do editor de tema.")
    }
  },
  // Toolbar, inspector, contrast checker and palette generator.
  toolbar: {
    background: color("{color.surface.0}", "Fundo da barra de modo, densidade, escala e prévia do editor de tema."),
    borderColor: color("{color.line.default}", "Linha sob a barra de modo, densidade, escala e prévia do editor de tema."),
    paddingX: dimension("0.875rem", "Espaço horizontal interno da barra do editor de tema."),
    paddingY: dimension("0.5rem", "Espaço vertical interno da barra do editor de tema."),
    gap: dimension("0.75rem", "Espaço entre os controles da barra do editor de tema.")
  },
  inspector: {
    row: {
      paddingX: dimension("0.5rem", "Espaço horizontal interno da linha de token no inspetor do editor de tema."),
      paddingY: dimension("0.25rem", "Espaço vertical interno da linha de token no inspetor do editor de tema."),
      gap: dimension("0.5rem", "Espaço entre a amostra, o nome e o valor da linha de token no inspetor."),
      radius: dimension("{radius.control}", "Raio da linha de token no inspetor do editor de tema."),
      hover: {
        background: color("{color.surface.3}", "Fundo da linha de token do inspetor sob o ponteiro.")
      }
    },
    swatch: {
      size: dimension("1rem", "Lado da amostra de cor da linha de token no inspetor."),
      radius: dimension("0.25rem", "Raio da amostra de cor da linha de token no inspetor."),
      borderColor: color("{color.line.strong}", "Borda da amostra de cor da linha de token no inspetor.")
    },
    highlight: {
      borderColor: color("{color.focus}", "Contorno do elemento do app apontado ou selecionado pelo inspetor do editor de tema."),
      borderWidth: dimension("2px", "Espessura do contorno do elemento apontado ou selecionado pelo inspetor.")
    }
  },
  contrast: {
    pair: {
      padding: dimension("0.5rem", "Espaço interno do cartão de um par de texto e fundo no verificador de contraste."),
      gap: dimension("0.625rem", "Espaço entre a amostra, os tokens e as razões de um par no verificador de contraste."),
      radius: dimension("{radius.control}", "Raio do cartão de um par no verificador de contraste."),
      borderColor: color("{color.line.default}", "Borda do cartão de um par que passa em AA no verificador de contraste."),
      fail: {
        borderColor: color("{color.danger.default}", "Borda do cartão de um par abaixo de AA no modo em edição.")
      }
    },
    sample: {
      width: dimension("3.25rem", 'Largura da amostra "Aa" de um par no verificador de contraste.'),
      height: dimension("2.5rem", 'Altura da amostra "Aa" de um par no verificador de contraste.'),
      radius: dimension("0.375rem", 'Raio da amostra "Aa" de um par no verificador de contraste.'),
      borderColor: color("{color.line.strong}", 'Borda da amostra "Aa" de um par no verificador de contraste.'),
      fontWeight: fontWeight("600", 'Peso da fonte da amostra "Aa" de um par no verificador de contraste.')
    }
  },
  palette: {
    shades: {
      radius: dimension("{radius.control}", "Raio da faixa com os 11 tons no gerador de paleta."),
      borderColor: color("{color.line.strong}", "Borda da faixa com os 11 tons no gerador de paleta.")
    },
    shade: {
      height: dimension("3.875rem", "Altura de cada tom da faixa no gerador de paleta."),
      fontSize: dimension("0.5625rem", "Tamanho da fonte do número e do contraste de cada tom no gerador de paleta."),
      label: {
        fontSize: dimension("0.5rem", "Tamanho da fonte do papel (default, hover, active, base) marcado sobre um tom."),
        fontWeight: fontWeight("700", "Peso da fonte do papel marcado sobre um tom no gerador de paleta.")
      }
    }
  }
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
    margin: dimension("0.5rem", "Espaço abaixo do cabeçalho da árvore."),
    /**
     * Título do cabeçalho do `smz-ui-tree` (@ngx-smz/core). Os padrões seguem o `<h3 class="m-2">` que o título era antes
     * (margem `m-2`, negrito), sem depender do estilo global de heading do app.
     */
    title: {
      fontSize: dimension("1.0625rem", "Tamanho de fonte do título do cabeçalho do smz-ui-tree."),
      fontWeight: fontWeight("700", "Peso da fonte do título do cabeçalho do smz-ui-tree."),
      color: color("{color.fg.default}", "Cor do título do cabeçalho do smz-ui-tree."),
      margin: dimension("0.5rem", "Margem do título do cabeçalho do smz-ui-tree (abreviação CSS).")
    }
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
    size: dimension("1.5rem", "Largura e altura do botão de expandir da árvore."),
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
      opacity: number("{input.disabled.opacity}", "Opacidade do campo do tree-select desabilitado."),
      background: color("{treeSelect.trigger.background}", "Fundo do campo do tree-select desabilitado."),
      color: color("{treeSelect.trigger.color}", "Texto do campo do tree-select desabilitado."),
      borderColor: color("{treeSelect.trigger.borderColor}", "Borda do campo do tree-select desabilitado.")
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

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/tenant-switch.ts
var TENANT_SWITCH_TOKENS = {
  minWidth: dimension("auto", "Largura mínima da troca de tenant (o seletor encolhe até o nome do tenant mais longo sem ela).")
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/tree-with-details.ts
var TREE_WITH_DETAILS_TOKENS = {
  panel: {
    radius: dimension("0.25rem", "Raio do painel da árvore e do painel de detalhes."),
    background: color("{color.surface.1}", "Fundo do painel da árvore e do painel de detalhes."),
    color: color("{color.fg.default}", "Texto do painel da árvore e do painel de detalhes."),
    borderColor: color("{color.line.default}", "Borda do painel da árvore e do painel de detalhes.")
  },
  empty: {
    fontSize: dimension("{text.xl}", "Tamanho de fonte da mensagem de nenhum item selecionado no painel de detalhes."),
    icon: {
      fontSize: dimension("3rem", "Tamanho do ícone da mensagem de nenhum item selecionado no painel de detalhes."),
      color: color("#eab308", "Cor do ícone da mensagem de nenhum item selecionado no painel de detalhes.")
    }
  }
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/index.ts
var SMZ_COMPONENT_TOKENS = {
  access: ACCESS_TOKENS,
  accordion: ACCORDION_TOKENS,
  autoComplete: AUTO_COMPLETE_TOKENS,
  badge: BADGE_TOKENS,
  blockUi: BLOCK_UI_TOKENS,
  button: BUTTON_TOKENS,
  card: CARD_TOKENS,
  cardList: CARD_LIST_TOKENS,
  chart: CHART_TOKENS,
  checkbox: CHECKBOX_TOKENS,
  colorPicker: COLOR_PICKER_TOKENS,
  comments: COMMENTS_TOKENS,
  configurator: CONFIGURATOR_TOKENS,
  dataInfo: DATA_INFO_TOKENS,
  dataView: DATA_VIEW_TOKENS,
  datePicker: DATE_PICKER_TOKENS,
  dialog: DIALOG_TOKENS,
  divider: DIVIDER_TOKENS,
  dock: DOCK_TOKENS,
  document: DOCUMENT_TOKENS,
  drawer: DRAWER_TOKENS,
  dynamicDialog: DYNAMIC_DIALOG_TOKENS,
  easyTable: EASY_TABLE_TOKENS,
  eventTimeline: EVENT_TIMELINE_TOKENS,
  exportDialog: EXPORT_DIALOG_TOKENS,
  faqs: FAQS_TOKENS,
  fileUpload: FILE_UPLOAD_TOKENS,
  floatLabel: FLOAT_LABEL_TOKENS,
  form: FORM_TOKENS,
  gauge: GAUGE_TOKENS,
  iconField: ICON_FIELD_TOKENS,
  infoDate: INFO_DATE_TOKENS,
  input: INPUT_TOKENS,
  inputMask: INPUT_MASK_TOKENS,
  inputNumber: INPUT_NUMBER_TOKENS,
  layout: LAYOUT_TOKENS,
  layoutErrors: LAYOUT_ERRORS_TOKENS,
  listbox: LISTBOX_TOKENS,
  login: LOGIN_TOKENS,
  menu: MENU_TOKENS,
  message: MESSAGE_TOKENS,
  messages: MESSAGES_TOKENS,
  multiSelect: MULTI_SELECT_TOKENS,
  notifications: NOTIFICATIONS_TOKENS,
  paginator: PAGINATOR_TOKENS,
  panel: PANEL_TOKENS,
  password: PASSWORD_TOKENS,
  orderList: ORDER_LIST_TOKENS,
  pickList: PICK_LIST_TOKENS,
  popover: POPOVER_TOKENS,
  progressBar: PROGRESS_BAR_TOKENS,
  progressSpinner: PROGRESS_SPINNER_TOKENS,
  radioButton: RADIO_BUTTON_TOKENS,
  select: SELECT_TOKENS,
  selectButton: SELECT_BUTTON_TOKENS,
  skeleton: SKELETON_TOKENS,
  splitter: SPLITTER_TOKENS,
  svg: SVG_TOKENS,
  table: TABLE_TOKENS,
  tabs: TABS_TOKENS,
  tag: TAG_TOKENS,
  // One group in four files, so each area of the editor grows in its own file.
  themeEditor: THEME_EDITOR_TOKENS,
  timeline: TIMELINE_TOKENS,
  toast: TOAST_TOKENS,
  toggleSwitch: TOGGLE_SWITCH_TOKENS,
  toolbar: TOOLBAR_TOKENS,
  tooltip: TOOLTIP_TOKENS,
  tree: TREE_TOKENS,
  treeSelect: TREE_SELECT_TOKENS,
  treeTable: TREE_TABLE_TOKENS,
  treeWithDetails: TREE_WITH_DETAILS_TOKENS,
  tenantSwitch: TENANT_SWITCH_TOKENS
};

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/primitive.ts
var SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
var palette = (name, hex) => Object.fromEntries(SHADES.map((shade, index) => [String(shade), token("color", `#${hex[index]}`, `${name} ${shade}`)]));
var chartPalette = (name, hex) => Object.fromEntries(hex.map((value, index) => [String(index + 1), token("color", `#${value}`, `Paleta de gráfico ${name}, cor ${index + 1}`)]));
var SMZ_PRIMITIVE_TOKENS = {
  white: token("color", "#ffffff", "Branco"),
  black: token("color", "#000000", "Preto"),
  slate: palette("Slate", ["f8fafc", "f1f5f9", "e2e8f0", "cbd5e1", "94a3b8", "64748b", "475569", "334155", "1e293b", "0f172a", "020617"]),
  gray: palette("Gray", ["f9fafb", "f3f4f6", "e5e7eb", "d1d5db", "9ca3af", "6b7280", "4b5563", "374151", "1f2937", "111827", "030712"]),
  blue: palette("Blue", ["eff6ff", "dbeafe", "bfdbfe", "93c5fd", "60a5fa", "3b82f6", "2563eb", "1d4ed8", "1e40af", "1e3a8a", "172554"]),
  red: palette("Red", ["fef2f2", "fee2e2", "fecaca", "fca5a5", "f87171", "ef4444", "dc2626", "b91c1c", "991b1b", "7f1d1d", "450a0a"]),
  green: palette("Green", ["f0fdf4", "dcfce7", "bbf7d0", "86efac", "4ade80", "22c55e", "16a34a", "15803d", "166534", "14532d", "052e16"]),
  amber: palette("Amber", ["fffbeb", "fef3c7", "fde68a", "fcd34d", "fbbf24", "f59e0b", "d97706", "b45309", "92400e", "78350f", "451a03"]),
  /**
   * Paletas que o configurador do `@ngx-smz/layout` oferece além das de cima. Cor primária: as do Tailwind
   * (`emerald` a `rose`, mais `green`, `amber` e `blue`, que já estão acima). Superfície: os neutros do Tailwind
   * (`zinc`, `neutral`, `stone`, mais `slate` e `gray`) e os três herdados dos temas antigos (`soho`, `viva`, `ocean`).
   */
  emerald: palette("Emerald", ["ecfdf5", "d1fae5", "a7f3d0", "6ee7b7", "34d399", "10b981", "059669", "047857", "065f46", "064e3b", "022c22"]),
  lime: palette("Lime", ["f7fee7", "ecfccb", "d9f99d", "bef264", "a3e635", "84cc16", "65a30d", "4d7c0f", "3f6212", "365314", "1a2e05"]),
  orange: palette("Orange", ["fff7ed", "ffedd5", "fed7aa", "fdba74", "fb923c", "f97316", "ea580c", "c2410c", "9a3412", "7c2d12", "431407"]),
  yellow: palette("Yellow", ["fefce8", "fef9c3", "fef08a", "fde047", "facc15", "eab308", "ca8a04", "a16207", "854d0e", "713f12", "422006"]),
  teal: palette("Teal", ["f0fdfa", "ccfbf1", "99f6e4", "5eead4", "2dd4bf", "14b8a6", "0d9488", "0f766e", "115e59", "134e4a", "042f2e"]),
  cyan: palette("Cyan", ["ecfeff", "cffafe", "a5f3fc", "67e8f9", "22d3ee", "06b6d4", "0891b2", "0e7490", "155e75", "164e63", "083344"]),
  sky: palette("Sky", ["f0f9ff", "e0f2fe", "bae6fd", "7dd3fc", "38bdf8", "0ea5e9", "0284c7", "0369a1", "075985", "0c4a6e", "082f49"]),
  indigo: palette("Indigo", ["eef2ff", "e0e7ff", "c7d2fe", "a5b4fc", "818cf8", "6366f1", "4f46e5", "4338ca", "3730a3", "312e81", "1e1b4b"]),
  violet: palette("Violet", ["f5f3ff", "ede9fe", "ddd6fe", "c4b5fd", "a78bfa", "8b5cf6", "7c3aed", "6d28d9", "5b21b6", "4c1d95", "2e1065"]),
  purple: palette("Purple", ["faf5ff", "f3e8ff", "e9d5ff", "d8b4fe", "c084fc", "a855f7", "9333ea", "7e22ce", "6b21a8", "581c87", "3b0764"]),
  fuchsia: palette("Fuchsia", ["fdf4ff", "fae8ff", "f5d0fe", "f0abfc", "e879f9", "d946ef", "c026d3", "a21caf", "86198f", "701a75", "4a044e"]),
  pink: palette("Pink", ["fdf2f8", "fce7f3", "fbcfe8", "f9a8d4", "f472b6", "ec4899", "db2777", "be185d", "9d174d", "831843", "500724"]),
  rose: palette("Rose", ["fff1f2", "ffe4e6", "fecdd3", "fda4af", "fb7185", "f43f5e", "e11d48", "be123c", "9f1239", "881337", "4c0519"]),
  zinc: palette("Zinc", ["fafafa", "f4f4f5", "e4e4e7", "d4d4d8", "a1a1aa", "71717a", "52525b", "3f3f46", "27272a", "18181b", "09090b"]),
  neutral: palette("Neutral", ["fafafa", "f5f5f5", "e5e5e5", "d4d4d4", "a3a3a3", "737373", "525252", "404040", "262626", "171717", "0a0a0a"]),
  stone: palette("Stone", ["fafaf9", "f5f5f4", "e7e5e4", "d6d3d1", "a8a29e", "78716c", "57534e", "44403c", "292524", "1c1917", "0c0a09"]),
  soho: palette("Soho", ["ececec", "dedfdf", "c4c4c6", "adaeb0", "97979b", "7f8084", "6a6b70", "55565b", "3f4046", "2c2c34", "16161d"]),
  viva: palette("Viva", ["f3f3f3", "e7e7e8", "cfd0d0", "b7b8b9", "9fa1a1", "87898a", "6e7173", "565a5b", "3e4244", "262b2c", "0e1315"]),
  ocean: palette("Ocean", ["fbfcfc", "F7F9F8", "EFF3F2", "DADEDD", "B1B7B6", "828787", "5F7274", "415B61", "29444E", "183240", "0c1920"]),
  /** Paletas dos gráficos (`ChartColorSelector` do `@ngx-smz/core`). O tema troca uma cor em `primitive.chart.<paleta>.<n>`. */
  chart: {
    bright1: chartPalette("Bright1", ["01A5E4", "8DD7BF", "FF96C5", "FF5768", "FFBF65"]),
    bright2: chartPalette("Bright2", ["FC6328", "FFD872", "F2D4CC", "E77577", "6C88C4"]),
    bright3: chartPalette("Bright3", ["C05780", "FF828B", "E7C582", "00B0BA", "0065A2"]),
    bright4: chartPalette("Bright4", ["00CDAC", "FF6F68", "FFDACC", "FF60A8", "CFF800"]),
    bright5: chartPalette("Bright5", ["FF5C77", "4DD091", "FFEC59", "FFA23A", "74737A"]),
    spring1: chartPalette("Spring1", ["AFDDD5", "FFA700", "FFCCDD", "F56093", "64864A"]),
    spring2: chartPalette("Spring2", ["DFE6E6", "EFDEC0", "FF7E5A", "FFBD00", "7DB954"]),
    spring3: chartPalette("Spring3", ["FEDDCB", "FFC700", "CEE8E5", "C6C598", "FEE100"]),
    spring4: chartPalette("Spring4", ["FAC4C4", "E9E7AD", "FDBB9F", "FFFFFF", "EADCC3"]),
    spring5: chartPalette("Spring5", ["EEF3B4", "FFB27B", "FF284B", "7ABAA1", "CFEAE4"]),
    summer1: chartPalette("Summer1", ["53CFDA", "EFF2E6", "FF7994", "FFC900", "FFED00"]),
    summer2: chartPalette("Summer2", ["FF8860", "F7D635", "D6E8D9", "F1C9C2", "1F3D51"]),
    summer3: chartPalette("Summer3", ["FF3747", "FF8B0F", "FFD600", "EAE45F", "DDF5C2"]),
    summer4: chartPalette("Summer4", ["FF458F", "FF8352", "DEE500", "00E1DF", "00C3AF"]),
    summer5: chartPalette("Summer5", ["EDF7DD", "4FCBBB", "2494CC", "EF39A7", "FFAE90"]),
    pastel1: chartPalette("Pastel1", ["ABDEE6", "CBAACB", "FFFFB5", "FFCCB6", "F3B0C3"]),
    pastel2: chartPalette("Pastel2", ["FF968A", "FFAEA5", "FFC5BF", "F6EAC2", "ECD5E3"]),
    pastel3: chartPalette("Pastel3", ["FF968A", "FFAEA5", "FFC5BF", "FFD8BE", "FFC8A2"]),
    pastel4: chartPalette("Pastel4", ["D4F0F0", "8FCACA", "CCE2CB", "B6CFB6", "97C1A9"]),
    pastel5: chartPalette("Pastel5", ["FCB9AA", "FFDBCC", "ECEAE4", "A2E1DB", "55CBCD"]),
    winter1: chartPalette("Winter1", ["445A67", "57838D", "B4C9C7", "F3BFB3", "CCADB2"]),
    winter2: chartPalette("Winter2", ["FFEFFF", "F6F7FB", "E0F8F5", "BEEDE5", "A7D9C9"]),
    winter3: chartPalette("Winter3", ["50B4D8", "9EDDEF", "F7E5D7", "D7E2EA", "96B3C2"]),
    winter4: chartPalette("Winter4", ["FFDAD1", "FFEDDA", "CAB3C1", "6E7B8F", "2E3332"]),
    winter5: chartPalette("Winter5", ["C29BA3", "E3BFB7", "FFE4C9", "B7EAF7", "8A9BA7"]),
    gemstone1: chartPalette("Gemstone1", ["53051D", "9E1C5C", "EF70AA", "FF8C94", "F12761"]),
    gemstone2: chartPalette("Gemstone2", ["00C6C7", "96D5E2", "00ACA5", "006F60", "005245"]),
    gemstone3: chartPalette("Gemstone3", ["EEAC4D", "FFF2C3", "EE84B3", "740E4C", "E2035D"]),
    gemstone4: chartPalette("Gemstone4", ["B57E79", "FF6F68", "00E9E7", "006072", "5C2A2E"]),
    gemstone5: chartPalette("Gemstone5", ["20503E", "187B30", "75E0B0", "2D8498", "4CB0A6"]),
    autumn1: chartPalette("Autumn1", ["57291F", "C0413B", "D77B5F", "FF9200", "FFCD73"]),
    autumn2: chartPalette("Autumn2", ["F7E5BF", "C87505", "F18E3F", "E59579", "C14C32"]),
    autumn3: chartPalette("Autumn3", ["80003A", "8CB5B5", "6C3400", "FFA400", "EC410B"]),
    autumn4: chartPalette("Autumn4", ["E63400", "8CB5B5", "6C3400", "FFA400", "41222A"]),
    autumn5: chartPalette("Autumn5", ["FFF7C2", "FFB27B", "FF7B80", "BC7576", "696B7E"]),
    vivid1: chartPalette("Vivid1", ["FF3784", "36A2EB", "4BC0C0", "F77825", "9966FF"]),
    vivid2: chartPalette("Vivid2", ["0074D9", "FF4136", "2ECC40", "FF851B", "7FDBFF"]),
    vivid3: chartPalette("Vivid3", ["2D95EC", "F6BA2A", "F64D2A", "8ABB21", "E2711D"]),
    vivid4: chartPalette("Vivid4", ["EC1F24", "69BC45", "3651A2", "F3EC1F", "6CCCDE"]),
    vivid5: chartPalette("Vivid5", ["EC0F7B", "F6831B", "97C93B", "6CC175", "6950A1"]),
    vivid6: chartPalette("Vivid6", ["CD1724", "07B8FF", "34A300", "8D4D00", "FFE700"]),
    general1: chartPalette("General1", ["4573A7", "AA4644", "89A54E", "71588F", "4298AF"]),
    general2: chartPalette("General2", ["DB843D", "93A9D0", "D09392", "BACD96", "A99BBE"]),
    general3: chartPalette("General3", ["68D4CD", "CFF67B", "94DAFB", "FD8080", "6C838D"]),
    general4: chartPalette("General4", ["26A0FC", "26E7A6", "FEBC3B", "FAB1B2", "8B75D7"]),
    general5: chartPalette("General5", ["E64345", "E48F1B", "F7D027", "6BA547", "619ED6"]),
    general6: chartPalette("General6", ["60CEED", "9CF168", "F7EA4A", "FBC543", "FFC9ED"]),
    general7: chartPalette("General7", ["64D0DA", "34B2E4", "065381", "8B103E", "E34856"]),
    general8: chartPalette("General8", ["FE912A", "E6696E", "B64D8B", "554D89", "003E59"]),
    red1: chartPalette("Red1", ["4F2623", "632724", "923734", "A93F3B", "BA5754"]),
    red2: chartPalette("Red2", ["D13A2C", "E14A3B", "F0594B", "F76959", "F7C6B5"]),
    blue1: chartPalette("Blue1", ["2244A1", "345DB3", "537BD2", "6A94DD", "9DC2F7"]),
    blue2: chartPalette("Blue2", ["2082CA", "3797D8", "44ABE8", "58C5EF", "78D8F5"]),
    green1: chartPalette("Green1", ["39590A", "51761C", "689E2C", "91C637", "A2D970"]),
    green2: chartPalette("Green2", ["005F03", "0F8D00", "2EC500", "48DE48", "9FF3A1"]),
    green3: chartPalette("Green3", ["CEC358", "D7C819", "E9DA1E", "F0E785", "F5F1B7"]),
    green4: chartPalette("Green4", ["0D754E", "10A86F", "46B98C", "76CBA8", "BBE4D4"]),
    yellow1: chartPalette("Yellow1", ["A07900", "C69A12", "E5B72B", "F1C04C", "F1D185"]),
    pink1: chartPalette("Pink1", ["C75B73", "DA7B8E", "E79099", "E4A2A7", "ECBCBC"]),
    pink2: chartPalette("Pink2", ["F73E3E", "F75D5D", "F77C7C", "F79B9B", "F7BABA"]),
    soft1: chartPalette("Soft1", ["FFCDD2", "F8BBD0", "E1BEE7", "D1C4E9", "C5CAE9"]),
    soft2: chartPalette("Soft2", ["BBDEFB", "B3E5FC", "B2EBF2", "B2DFDB", "C8E6C9"]),
    soft3: chartPalette("Soft3", ["DCEDC8", "F0F4C3", "FFECB3", "FFE0B2", "FFCCBC"])
  }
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
  minHeight: { keys: ["minHeight"], suffix: "-min" },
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
  return item.$appDefinedOnly === true ? `var(${item.cssVar}, var(${smzTokenDefaultVar(item)}, ${fallback}))` : `var(${item.cssVar}, ${fallback})`;
}
function smzTokenDefaultVar(item) {
  return `${item.cssVar}-default`;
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
function collect(tree, layer, into, problems) {
  const entries = Object.entries(tree ?? {});
  walk(entries.filter(([key]) => !MODE_KEYS.has(key)), layer, "", SMZ_THEME_MODES, into, problems);
  for (const mode of SMZ_THEME_MODES) {
    const node = tree?.[mode];
    if (node != null && typeof node === "object") walk(Object.entries(node), layer, "", [mode], into, problems);
    else if (node != null) problems.push(`"${mode}" na camada ${layer} precisa ser um objeto de tokens`);
  }
}
function walk(entries, layer, prefix, modes, into, problems) {
  for (const [key, node] of entries) {
    const path = prefix === "" ? key : `${prefix}.${key}`;
    if (node != null && typeof node === "object") {
      walk(Object.entries(node), layer, path, modes, into, problems);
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
  collect(definition.primitive, "primitive", own, problems);
  collect(definition.semantic, "semantic", own, problems);
  collect(definition.components, "component", own, problems);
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
  return factor !== 1 && scaled(item) && typeof item.$value === "string" && /\drem\b/.test(item.$value);
}
function scaled(item) {
  return item.$type === "dimension" && item.$unscaled !== true;
}
function desired(theme) {
  const out = { light: {}, dark: {}, warnings: [] };
  const factor = smzDimensionFactor(theme);
  for (const item of SMZ_TOKENS) {
    if (item.layer === "primitive") continue;
    if (item.layer === "component" && !declaresComponentToken(theme, item, factor)) continue;
    const name = item.$appDefinedOnly === true && theme.overrides[item.path] == null ? smzTokenDefaultVar(item) : item.cssVar;
    for (const mode of SMZ_THEME_MODES) {
      const compiled = scaled(item) ? scaleDimension(compile(theme, item, mode), factor) : compile(theme, item, mode);
      if (item.$legacyChannels == null) {
        out[mode][name] = compiled;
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
function fixedModeDeclarations(theme, mode, full) {
  const all = desired(theme);
  const own = all[mode];
  if (full) return { ...own };
  const other = all[mode === "dark" ? "light" : "dark"];
  const changed = smzThemeCssBlocks(theme);
  const picked = {};
  for (const [name, value] of Object.entries(own)) {
    if (other[name] !== value || name in changed.light || name in changed.dark) picked[name] = value;
  }
  return withDependents(picked, own);
}
function smzThemeToCss(theme, options = {}) {
  const blocks = smzThemeCssBlocks(theme, { full: options.full });
  const scope = options.scope;
  const density = (level) => scope == null ? `:root[data-smz-density='${level}']` : `${scope}[data-smz-density='${level}'], :root[data-smz-density='${level}'] ${scope}`;
  const densityBlocks = Object.entries(blocks.density).map(([level, declarations]) => block(density(level), declarations ?? {}));
  if (scope != null && options.mode != null) {
    return [block(scope, fixedModeDeclarations(theme, options.mode, options.full === true)), ...densityBlocks].filter(Boolean).join("\n");
  }
  if (scope != null && !options.full) {
    const all = desired(theme);
    blocks.light = withDependents(blocks.light, all.light);
    blocks.dark = withDependents({ ...blocks.dark }, all.dark);
    for (const name of Object.keys(blocks.light)) if (!(name in blocks.dark) && all.dark[name] !== blocks.light[name]) blocks.dark[name] = all.dark[name];
  }
  const base = scope ?? ":root";
  const dark = scope == null ? SMZ_DARK_ROOT_SELECTORS.join(",\n") : [...SMZ_DARK_ROOT_SELECTORS.map((root) => `${root} ${scope}`), `${scope}[data-smz-mode='dark']`].join(",\n");
  return [block(base, blocks.light), block(dark, blocks.dark), ...densityBlocks].filter(Boolean).join("\n");
}

// projects/ngx-smz-ui-kit/src/lib/theme/presets/index.ts
var smzDefaultPreset = SMZ_DEFAULT_THEME;
var SHOWCASE_LIGHT = {
  surface: { 0: "#f1f2f7", 3: "#e2e4ec" },
  fg: { default: "#2a2b30", muted: "#565861", subtle: "#878b97" },
  line: { default: "#e2e4ec", strong: "#cfd2dc" }
};
var smzAthenaPreset = defineSmzTheme({
  name: "athena",
  semantic: {
    light: {
      color: {
        ...SHOWCASE_LIGHT,
        primary: { default: "#970c10", hover: "#860b0f", active: "#6f090c" },
        focus: "#970c10"
      }
    },
    dark: {
      color: {
        primary: { default: "#e56f74", hover: "#f2a8ab", active: "#f9cfd1", contrast: "#2a0304" },
        focus: "#e56f74"
      }
    }
  }
});
var smzHephaestusPreset = defineSmzTheme({
  name: "hephaestus",
  semantic: {
    light: {
      color: {
        ...SHOWCASE_LIGHT,
        primary: { default: "{amber.400}", hover: "{amber.500}", active: "{amber.600}", contrast: "{gray.800}" },
        focus: "{amber.500}"
      }
    },
    dark: {
      color: {
        primary: { default: "{amber.400}", hover: "{amber.300}", active: "{amber.200}", contrast: "{gray.800}" },
        focus: "{amber.400}"
      }
    }
  }
});
var smzLegacyPrimePreset = defineSmzTheme({
  name: "legacyPrime",
  semantic: {
    radius: { control: "6px", card: "6px", overlay: "6px" },
    light: {
      color: {
        primary: { default: "{blue.500}", hover: "{blue.600}", active: "{blue.700}", contrast: "{white}" },
        focus: "{blue.500}",
        surface: { 0: "#eff3f8", 1: "{white}", 2: "{white}", 3: "{gray.100}" },
        fg: { default: "{gray.600}", muted: "{gray.500}", subtle: "{gray.400}" },
        line: { default: "#dfe7ef", strong: "{gray.300}" }
      }
    },
    dark: {
      color: {
        primary: { default: "{blue.400}", hover: "{blue.300}", active: "{blue.200}", contrast: "{gray.950}" },
        focus: "{blue.400}",
        surface: { 0: "{gray.900}", 1: "{gray.800}", 2: "{gray.800}", 3: "{gray.700}" },
        fg: { default: "{gray.100}", muted: "{gray.300}", subtle: "{gray.400}" },
        line: { default: "{gray.700}", strong: "{gray.600}" }
      }
    }
  }
});
var SMZ_THEME_PRESETS = Object.freeze({
  default: smzDefaultPreset,
  legacyPrime: smzLegacyPrimePreset,
  athena: smzAthenaPreset,
  hephaestus: smzHephaestusPreset
});
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SMZ_COMPONENT_PROPERTIES,
  SMZ_CONTRAST_AA,
  SMZ_DARK_ROOT_SELECTORS,
  SMZ_DEFAULT_THEME,
  SMZ_THEME_PRESETS,
  SMZ_TOKENS,
  SMZ_TOKEN_CATALOG,
  SMZ_TOKEN_GALLERY_ENTRIES,
  defineSmzTheme,
  smzAthenaPreset,
  smzCatalogSummary,
  smzComposite,
  smzContrastRatio,
  smzDefaultPreset,
  smzDimensionFactor,
  smzFindToken,
  smzHephaestusPreset,
  smzIsTokenDefinition,
  smzLegacyPrimePreset,
  smzLiteralTokenValue,
  smzLuminance,
  smzParseColor,
  smzRawTokenValue,
  smzThemeCssBlocks,
  smzThemeToCss,
  smzToChannels,
  smzTokenCssVar,
  smzTokenDefaultVar,
  smzTokenGalleryEntries,
  smzTokenReferences,
  smzTokenVarExpression,
  token
});
