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
  smzTokenReferences: () => smzTokenReferences,
  smzTokenVarExpression: () => smzTokenVarExpression,
  token: () => token
});
module.exports = __toCommonJS(stdin_exports);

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

// projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/index.ts
var SMZ_COMPONENT_TOKENS = {
  button: BUTTON_TOKENS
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
  fontFamily: { keys: ["fontFamily"] },
  lineHeight: { keys: ["lineHeight"] },
  borderWidth: { keys: ["borderWidth"] },
  ringWidth: { keys: ["ringWidth"] },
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
var REFERENCE = /{([^{}]+)}/g;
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
  smzTokenReferences,
  smzTokenVarExpression,
  token
});
