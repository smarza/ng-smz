// Lógica dos comandos `migrate` e `apply` do CLI smz-theme (@ngx-smz/ui-kit).
//
// Só funções puras: recebem texto e devolvem texto ou dados. Quem lê e grava arquivos é bin/smz-theme.mjs.
// O motor (tokens/theme-engine.cjs) e o mapa (tokens/migration-map.json) chegam por parâmetro, para o mesmo código
// rodar no CLI e nos testes.

// ------------------------------------------------------------------------------------------------- CSS

/** Tira comentários de bloco e de linha (SCSS), preservando o conteúdo de strings e de `url(...)`. */
function stripComments(text) {
  let out = '';
  let index = 0;
  while (index < text.length) {
    const char = text[index];
    const next = text[index + 1];
    if (char === '"' || char === "'") {
      let end = index + 1;
      while (end < text.length && text[end] !== char) end += text[end] === '\\' ? 2 : 1;
      out += text.slice(index, end + 1);
      index = end + 1;
    } else if (char === '/' && next === '*') {
      const end = text.indexOf('*/', index + 2);
      index = end === -1 ? text.length : end + 2;
      out += ' ';
    } else if (char === '/' && next === '/' && text[index - 1] !== ':') {
      const end = text.indexOf('\n', index);
      index = end === -1 ? text.length : end;
    } else {
      out += char;
      index += 1;
    }
  }

  return out;
}

const squash = (text) => text.replace(/\s+/g, ' ').trim();

/** Divide por um separador fora de parênteses e colchetes: `a, b:is(c, d)` -> [`a`, `b:is(c, d)`]. */
export function splitTopLevel(text, separator) {
  const parts = [];
  let depth = 0;
  let current = '';
  for (const char of text) {
    if (char === '(' || char === '[') depth += 1;
    else if (char === ')' || char === ']') depth -= 1;
    if (depth === 0 && (separator === ' ' ? /\s/.test(char) : char === separator)) {
      parts.push(current);
      current = '';
    } else current += char;
  }
  parts.push(current);

  return parts.map((part) => part.trim()).filter((part) => part !== '');
}

function joinSelectors(parent, child) {
  if (parent === '') return child;
  const out = [];
  for (const outer of splitTopLevel(parent, ',')) {
    for (const inner of splitTopLevel(child, ',')) out.push(inner.includes('&') ? inner.replace(/&/g, outer) : `${outer} ${inner}`);
  }

  return out.join(', ');
}

function parseDeclaration(text) {
  const colon = text.indexOf(':');
  if (colon <= 0) return null;
  const property = text.slice(0, colon).trim();
  if (!/^(--)?[a-zA-Z_-][\w-]*$/.test(property)) return null;
  const raw = squash(text.slice(colon + 1));
  const important = /!important$/i.test(raw);

  return { property: property.startsWith('--') ? property : property.toLowerCase(), value: important ? raw.replace(/\s*!important$/i, '') : raw, important };
}

/**
 * Lê CSS ou SCSS simples (aninhamento e `&`) e devolve as regras achatadas, na ordem do arquivo:
 * `{ selector, media, declarations: [{ property, value, important }] }`.
 * Não é um compilador Sass: variáveis `$x`, mixins e funções ficam como texto.
 */
export function parseCssRules(source) {
  const text = stripComments(source);
  const rules = [];
  const stack = [{ selector: '', media: '', rule: null }];
  let buffer = '';
  let depth = 0;
  const flush = () => {
    const declaration = parseDeclaration(buffer);
    const top = stack[stack.length - 1];
    if (declaration != null && top.rule != null) top.rule.declarations.push(declaration);
    buffer = '';
  };
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (char === '"' || char === "'") {
      let end = index + 1;
      while (end < text.length && text[end] !== char) end += text[end] === '\\' ? 2 : 1;
      buffer += text.slice(index, end + 1);
      index = end;
    } else if (char === '(') {
      depth += 1;
      buffer += char;
    } else if (char === ')') {
      depth -= 1;
      buffer += char;
    } else if (char === '#' && text[index + 1] === '{') {
      const end = text.indexOf('}', index);
      buffer += text.slice(index, end + 1);
      index = end;
    } else if (char === '{' && depth === 0) {
      const head = squash(buffer);
      buffer = '';
      const parent = stack[stack.length - 1];
      if (parent.skip) {
        stack.push({ selector: '', media: '', rule: null, skip: true });
      } else if (head.startsWith('@')) {
        // Blocos condicionais mantêm o contexto; os demais (@keyframes, @font-face, @mixin…) não têm regras de app.
        const isMedia = /^@(media|supports|container|layer)\b/.test(head);
        stack.push({ selector: parent.selector, media: isMedia ? squash(`${parent.media} ${head}`) : parent.media, rule: isMedia ? parent.rule : null, skip: !isMedia });
      } else {
        const rule = { selector: joinSelectors(parent.selector, head), media: parent.media, declarations: [] };
        rules.push(rule);
        stack.push({ selector: rule.selector, media: parent.media, rule });
      }
    } else if (char === '}' && depth === 0) {
      flush();
      if (stack.length > 1) stack.pop();
    } else if (char === ';' && depth === 0) {
      flush();
    } else buffer += char;
  }

  return rules.filter((rule) => rule.declarations.length > 0);
}

/** Propriedade canônica usada no mapa: `background-color` -> `background`, `border-top` -> `border-color`, `padding-left` -> `padding`. */
export function canonicalProperty(property) {
  if (property === 'background-color') return 'background';
  if (/^border(-(top|right|bottom|left|inline|block)(-(start|end))?)?(-color)?$/.test(property)) return 'border-color';
  if (/^padding-/.test(property)) return 'padding';
  if (property === 'min-width') return 'width';

  return property;
}

function fragmentMatches(selector, fragment) {
  return fragment.split('|').some((option) => {
    const escaped = option.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (option.startsWith(':')) return selector.includes(option);
    if (option.startsWith('.') || option.startsWith('#')) return new RegExp(`${escaped}(?![\\w-])`).test(selector);

    return new RegExp(`(^|[\\s>+~,(])${escaped}(?![\\w-])`).test(selector);
  });
}

const STATE = /:(hover|focus-visible|focus-within|focus|active|disabled|checked)(?![\w-])|\.p-(highlight|focus|disabled)(?![\w-])/g;

/** Último seletor composto, o que a regra de fato estiliza: `.a .b > th:hover` -> `th:hover`. */
function subjectOf(selector) {
  let depth = 0;
  let start = 0;
  for (let index = 0; index < selector.length; index += 1) {
    const char = selector[index];
    if (char === '(' || char === '[') depth += 1;
    else if (char === ')' || char === ']') depth -= 1;
    else if (depth === 0 && /[\s>+~]/.test(char)) start = index + 1;
  }

  return selector.slice(start);
}

/**
 * Entradas do mapa que casam com um seletor e uma propriedade. Todos os fragmentos precisam aparecer no seletor e ao
 * menos um no elemento estilizado (`.p-dialog .minha-classe` não é uma sobrescrita de `.p-dialog`). Ficam só as mais
 * específicas (mais fragmentos).
 */
export function matchSelectorEntries(entries, selector, property) {
  const canonical = canonicalProperty(property);
  const found = [];
  for (const part of splitTopLevel(selector, ',')) {
    const subject = subjectOf(part.trim());
    const states = subject.match(STATE) ?? [];
    for (const entry of entries) {
      if (entry.property !== canonical || found.includes(entry)) continue;
      // Regra de estado (`:hover`, `.p-highlight`) só casa com entrada daquele estado: o token do estado é outro.
      if (states.some((state) => !entry.match.includes(state))) continue;
      if (entry.match.every((fragment) => fragmentMatches(part, fragment)) && entry.match.some((fragment) => fragmentMatches(subject, fragment))) found.push(entry);
    }
  }
  const best = Math.max(0, ...found.map((entry) => entry.match.length));

  return found.filter((entry) => entry.match.length === best);
}

// ------------------------------------------------------------------------------------------------- valores

const toHex = ({ r, g, b }) => `#${[r, g, b].map((part) => part.toString(16).padStart(2, '0')).join('')}`;

/** Índice `#rrggbb` -> caminho do primitivo (`slate.900`). Em caso de empate vale a ordem do catálogo. */
function primitiveIndex(engine) {
  const index = new Map();
  for (const item of engine.SMZ_TOKENS) {
    if (item.layer !== 'primitive' || item.$type !== 'color' || typeof item.$value !== 'string') continue;
    const parsed = engine.smzParseColor(item.$value);
    if (parsed != null && parsed.a === 1 && !index.has(toHex(parsed))) index.set(toHex(parsed), item.path);
  }

  return index;
}

function variableIndex(engine) {
  const byVariable = new Map();
  for (const item of engine.SMZ_TOKENS) {
    if (item.layer === 'primitive') continue;
    byVariable.set(item.cssVar, { item, channels: false });
    if (item.$legacyChannels != null) byVariable.set(item.$legacyChannels, { item, channels: true });
  }

  return byVariable;
}

/**
 * Converte um valor CSS para o que vai no arquivo de tema: cor opaca vira `{paleta.tom}` quando é igual a um primitivo
 * ou `#rrggbb`; `var(--legada)` e `var(--smz-…)` viram referência `{caminho}`. O resto fica como está.
 */
export function convertValue(value, context) {
  const { engine, map, primitives, variables } = context;
  const color = engine.smzParseColor(value);
  if (color != null && color.a === 1) return primitives.get(toHex(color)) != null ? `{${primitives.get(toHex(color))}}` : toHex(color);
  const reference = (name) => {
    const known = variables.get(name);
    if (known != null) return known.item.path;

    return map.variables[name]?.token ?? null;
  };
  let out = value.replace(/rgba?\(\s*var\((--[\w-]+)\)\s*\)/g, (whole, name) => (reference(name) != null && variables.get(name)?.channels ? `{${reference(name)}}` : whole));
  out = out.replace(/var\((--[\w-]+)\)/g, (whole, name) => (reference(name) != null && !variables.get(name)?.channels ? `{${reference(name)}}` : whole));

  return out;
}

export function createContext(engine, map) {
  return { engine, map, primitives: primitiveIndex(engine), variables: variableIndex(engine) };
}

// ------------------------------------------------------------------------------------------------- árvore do tema

const LAYER_KEYS = { primitive: 'primitive', semantic: 'semantic', component: 'components' };
const MODES = ['light', 'dark'];
const DENSITIES = ['compact', 'normal', 'comfortable'];

const objectNode = () => ({ type: 'object', entries: [] });
const literalNode = (value) => ({ type: 'literal', value });

function child(node, key) {
  return node.entries.find((entry) => entry.key === key)?.value;
}

function setPath(root, segments, value) {
  let node = root;
  for (const [position, key] of segments.entries()) {
    const last = position === segments.length - 1;
    const existing = child(node, key);
    if (last) {
      if (existing != null && existing.type === 'object') throw new Error(`"${segments.join('.')}" é um grupo no arquivo de tema, não um valor.`);
      if (existing != null) node.entries.find((entry) => entry.key === key).value = value;
      else node.entries.push({ key, value });
    } else if (existing == null) {
      const created = objectNode();
      node.entries.push({ key, value: created });
      node = created;
    } else if (existing.type !== 'object') {
      throw new Error(`"${segments.slice(0, position + 1).join('.')}" é um valor no arquivo de tema, não um grupo.`);
    } else node = existing;
  }
}

function deletePath(root, segments) {
  const [key, ...rest] = segments;
  const index = root.entries.findIndex((entry) => entry.key === key);
  if (index === -1) return;
  const target = root.entries[index].value;
  if (rest.length === 0) {
    if (target.type !== 'object') root.entries.splice(index, 1);

    return;
  }
  if (target.type !== 'object') return;
  deletePath(target, rest);
  if (target.entries.length === 0) root.entries.splice(index, 1);
}

/** O motor lê as chaves na ordem do objeto, e um valor geral escrito depois de `light`/`dark` os sobrescreve: modos por último. */
function orderLayers(root) {
  for (const layer of Object.values(LAYER_KEYS)) {
    const node = child(root, layer);
    if (node == null || node.type !== 'object') continue;
    node.entries.sort((a, b) => Number(MODES.includes(a.key)) - Number(MODES.includes(b.key)) || (MODES.includes(a.key) ? MODES.indexOf(a.key) - MODES.indexOf(b.key) : 0));
  }
}

function toPlain(node) {
  if (node.type === 'object') return Object.fromEntries(node.entries.filter((entry) => entry.value.type !== 'raw').map((entry) => [entry.key, toPlain(entry.value)]));

  return node.value;
}

function fromPlain(value) {
  if (value != null && typeof value === 'object') {
    const node = objectNode();
    for (const [key, inner] of Object.entries(value)) node.entries.push({ key, value: fromPlain(inner) });

    return node;
  }

  return literalNode(value);
}

const quote = (text) => `'${String(text).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`;
const renderKey = (key) => (/^[A-Za-z_$][\w$]*$/.test(key) || /^(0|[1-9]\d*)$/.test(key) ? key : quote(key));

/** Escreve um nó como literal TypeScript, com dois espaços por nível. */
export function renderNode(node, indent = '') {
  if (node.type === 'raw') return node.code;
  if (node.type === 'ident') return node.name;
  if (node.type === 'literal') return typeof node.value === 'string' ? quote(node.value) : String(node.value);
  if (node.entries.length === 0) return '{}';
  const inner = `${indent}  `;

  return `{\n${node.entries.map((entry) => `${inner}${renderKey(entry.key)}: ${renderNode(entry.value, inner)},`).join('\n')}\n${indent}}`;
}

/** Literal TypeScript de um objeto simples (usado para os trechos sugeridos). */
export function renderPlain(value, indent = '') {
  return renderNode(fromPlain(value), indent);
}

function validateDefinition(engine, root, label) {
  try {
    engine.defineSmzTheme({ ...toPlain(root), name: label });
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : String(error));
  }
}

// ------------------------------------------------------------------------------------------------- migrate <theme.css>

const DARK_SELECTOR = /\.app-dark(?![\w-])|\.dark(?![\w-])|data-smz-mode\s*=\s*["']?dark/;
const ROOT_SELECTOR = /^(:root|html|body|:host)(?![\w-])/;

/** Modo de um seletor da lista: `dark` (seletor do modo escuro), `light` (raiz sem descendente: `:root`, `html:root`) ou `null`. */
function selectorMode(part) {
  if (DARK_SELECTOR.test(part)) return 'dark';

  return ROOT_SELECTOR.test(part) && !/\s/.test(part.replace(/\[[^\]]*\]/g, '')) ? 'light' : null;
}

/**
 * Modo do bloco: cada seletor da lista é classificado. Só raízes claras: `light`; só seletores escuros (ou
 * `prefers-color-scheme: dark`): `dark`; raiz clara e escura na mesma lista: `both` (valores dos dois modos).
 * Um seletor que não é raiz nem modo escuro (`.painel`) faz o bloco inteiro ser ignorado.
 */
function blockMode(rule) {
  const modes = new Set(splitTopLevel(rule.selector, ',').map(selectorMode));
  if (modes.size === 0 || modes.has(null)) return null;
  if (/prefers-color-scheme:\s*dark/.test(rule.media)) return 'dark';

  return modes.size === 2 ? 'both' : [...modes][0];
}

/**
 * Converte um CSS de tema antigo (variáveis `--smz-*` em `:root` e em um bloco escuro) na definição de tema.
 * Um bloco cuja lista de seletores cobre a raiz clara e a escura (`html:root, html:root.app-dark`) vale para os dois
 * modos; um valor igual nos dois modos sai uma vez, fora de `light`/`dark`.
 * Devolve `{ definition, source, report }`; `report.unknown` lista o que não foi convertido.
 */
export function migrateThemeCss(css, { engine, map, name = 'app', exportName = 'appTheme', origin = 'theme.css' }) {
  const context = createContext(engine, map);
  const values = new Map();
  const report = { converted: { light: 0, dark: 0 }, legacy: [], ignoredLegacy: [], unknown: [], ignoredBlocks: [], ignoredDeclarations: 0, notes: [] };
  for (const rule of parseCssRules(css)) {
    const mode = blockMode(rule);
    const custom = rule.declarations.filter((declaration) => declaration.property.startsWith('--'));
    report.ignoredDeclarations += rule.declarations.length - custom.length;
    if (custom.length === 0) continue;
    if (mode == null) {
      report.ignoredBlocks.push({ selector: rule.selector, variables: custom.map((declaration) => declaration.property) });
      continue;
    }
    for (const declaration of custom) {
      const known = context.variables.get(declaration.property);
      const legacy = known == null ? map.variables[declaration.property] : null;
      const item = known?.item ?? (legacy != null ? engine.smzFindToken(legacy.token) : null);
      if (item == null || item.layer === 'primitive') {
        report.unknown.push({ name: declaration.property, value: declaration.value, selector: rule.selector, reason: item == null ? 'sem token equivalente' : `escala fixa (${legacy.token}); use um token semântico` });
        continue;
      }
      const entry = values.get(item.path) ?? { item };
      const value = convertValue(declaration.value, context);
      let used = false;
      // Bloco dos dois modos: o valor entra em `light` e em `dark`; iguais, ele sai uma vez fora dos modos.
      for (const target of mode === 'both' ? MODES : [mode]) {
        const previous = entry[`${target}Source`];
        const previousLegacy = entry[`${target}Legacy`] === true;
        // Variável legada e `--smz-*` que dão no mesmo token: vale a `--smz-*`, em qualquer ordem; a legada é ignorada.
        if (previous != null && previous !== declaration.property && legacy != null && !previousLegacy) {
          report.ignoredLegacy.push({ name: declaration.property, token: item.path, mode: target, winner: previous });
          continue;
        }
        if (previous != null && previous !== declaration.property && legacy == null && previousLegacy) {
          report.ignoredLegacy.push({ name: previous, token: item.path, mode: target, winner: declaration.property });
          report.converted[target] -= 1;
        }
        else if (previous != null && previous !== declaration.property) report.notes.push(`${item.path} (${target}): definido por ${previous} e por ${declaration.property}; vale o último.`);
        entry[target] = value;
        entry[`${target}Source`] = declaration.property;
        entry[`${target}Legacy`] = legacy != null;
        report.converted[target] += 1;
        used = true;
      }
      if (legacy != null && used) report.legacy.push({ name: declaration.property, token: item.path });
      if (!used) continue;
      if (/var\(/.test(value)) report.notes.push(`${item.path} (${mode === 'both' ? 'claro e escuro' : mode}): "${value}" ainda lê uma variável CSS que o mapa não conhece; confira.`);
      values.set(item.path, entry);
    }
  }
  // Legada que perdeu para uma `--smz-*` em todos os modos em que aparecia não foi convertida: sai da lista.
  const sources = new Set([...values.values()].flatMap((entry) => MODES.map((target) => entry[`${target}Source`])));
  report.legacy = report.legacy.filter((item) => sources.has(item.name));

  const root = objectNode();
  root.entries.push({ key: 'name', value: literalNode(name) });
  for (const [path, entry] of values) {
    const layer = LAYER_KEYS[entry.item.layer];
    const segments = path.split('.');
    const perMode = entry.item.$value != null && typeof entry.item.$value === 'object';
    if (entry.light != null && entry.dark != null && entry.light === entry.dark) setPath(root, [layer, ...segments], literalNode(entry.light));
    else if (entry.light != null && entry.dark == null && !perMode) setPath(root, [layer, ...segments], literalNode(entry.light));
    else for (const mode of MODES) if (entry[mode] != null) setPath(root, [layer, mode, ...segments], literalNode(entry[mode]));
  }
  orderLayers(root);
  validateDefinition(engine, root, name);

  const source = [
    "import { defineSmzTheme } from '@ngx-smz/ui-kit';",
    '',
    '/**',
    ` * Arquivo de tema do app, gerado por \`smz-theme migrate\` a partir de ${origin}.`,
    ' * É o contrato de aparência das libs `@ngx-smz/*` neste app: o que mudar de aparência muda aqui.',
    ' * Aplique com `provideSmzTheme(' + exportName + ')` e remova o CSS de origem dos estilos do app.',
    ' */',
    `export const ${exportName} = defineSmzTheme(${renderNode(root)});`,
    '',
  ].join('\n');

  return { definition: toPlain(root), source, report };
}

// ------------------------------------------------------------------------------------------------- migrate --overrides

const BORDER_NOISE = /^(\d[\w.%]*|thin|medium|thick|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/;

function suggestionValues(entry, declaration, context) {
  let value = convertValue(declaration.value, context);
  if (entry.property === 'border-color' && !/-color$/.test(declaration.property)) {
    const parts = splitTopLevel(declaration.value, ' ').filter((part) => !BORDER_NOISE.test(part));
    if (parts.length !== 1 || /^(unset|initial|inherit|0)$/.test(parts[0])) return null;
    value = convertValue(parts[0], context);
  }
  if (entry.tokens.length === 2 && entry.property === 'padding' && declaration.property === 'padding') {
    const parts = splitTopLevel(declaration.value, ' ');
    if (parts.length > 2) return null;
    const [vertical, horizontal = vertical] = parts;

    return entry.tokens.map((token) => [token, /paddingX$/.test(token) ? horizontal : vertical]);
  }
  if (entry.property === 'padding' && declaration.property !== 'padding') return null;

  return entry.tokens.map((token) => [token, value]);
}

/** Prefixos de utilitário Tailwind que aceitam cor. */
const UTILITY_PREFIXES = 'bg|text|border(?:-[trblxyse])?|ring(?:-offset)?|divide|outline|fill|stroke|from|via|to|placeholder|decoration|accent|caret|shadow';

const count = (text, pattern) => (text.match(pattern) ?? []).length;

/**
 * Lê uma folha de sobrescritas do app e sugere o que passa para o arquivo de tema, a partir do mapa de migração.
 * Só relata: `suggestions` (seletor e propriedade -> tokens), `variables` e `utilities` legados e os substitutos,
 * `unmappedVariables` (variáveis lidas que o mapa não conhece) e `theme` (trecho pronto para `defineSmzTheme`).
 */
export function scanOverrides(source, { engine, map }) {
  const context = createContext(engine, map);
  const rules = parseCssRules(source);
  const suggestions = [];
  const theme = objectNode();
  let unmatchedRules = 0;
  for (const rule of rules) {
    let matched = false;
    for (const declaration of rule.declarations) {
      if (declaration.property.startsWith('--')) continue;
      for (const entry of matchSelectorEntries(map.selectors, rule.selector, declaration.property)) {
        matched = true;
        const pairs = suggestionValues(entry, declaration, context);
        suggestions.push({ selector: rule.selector, media: rule.media, property: declaration.property, value: declaration.value, tokens: entry.tokens, values: pairs == null ? null : Object.fromEntries(pairs), note: entry.note });
        for (const [token, value] of pairs ?? []) {
          const item = engine.smzFindToken(token);
          try {
            setPath(theme, [LAYER_KEYS[item.layer], ...token.split('.')], literalNode(value));
          } catch {
            // Conflito de forma entre duas sugestões: a lista acima continua valendo, o trecho fica sem esta.
          }
        }
      }
    }
    if (!matched) unmatchedRules += 1;
  }

  const text = stripComments(source);
  const variables = [];
  const unmappedVariables = [];
  const names = new Set(Array.from(text.matchAll(/(--[a-zA-Z][\w-]*)/g), (match) => match[1]));
  for (const name of names) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const reads = count(text, new RegExp(`var\\(\\s*${escaped}\\s*[,)]`, 'g'));
    const definitions = count(text, new RegExp(`(^|[;{\\s])${escaped}\\s*:`, 'g'));
    const known = map.variables[name];
    if (known != null) {
      const item = engine.smzFindToken(known.token);
      const css = item.layer === 'primitive' ? null : `var(${item.cssVar})`;
      variables.push({ name, reads, definitions, token: known.token, kind: known.kind, css, note: known.note ?? null });
    } else if (!context.variables.has(name) && reads > 0) unmappedVariables.push({ name, reads });
  }

  const utilities = [];
  for (const [legacy, next] of Object.entries(map.utilityColors)) {
    const pattern = new RegExp(`(?<![\\w-])(${UTILITY_PREFIXES})-${legacy}(?![\\w-])`, 'g');
    const found = new Map();
    for (const match of text.matchAll(pattern)) {
      found.set(match[1], (found.get(match[1]) ?? 0) + 1);
    }
    for (const [prefix, uses] of found) utilities.push({ name: `${prefix}-${legacy}`, replacement: `${prefix}-${next}`, uses });
  }
  orderLayers(theme);
  if (theme.entries.length > 0) validateDefinition(engine, theme, 'sugestao');

  return { rules: rules.length, unmatchedRules, suggestions, variables, unmappedVariables, utilities, theme: toPlain(theme) };
}

/** Texto do relatório de `migrate --overrides`. */
export function formatOverridesReport(result, file) {
  const lines = [`smz-theme migrate --overrides ${file}`, ''];
  lines.push(`Seletores internos com token equivalente: ${result.suggestions.length}`);
  for (const item of result.suggestions) {
    lines.push(`  ${item.selector} { ${item.property}: ${item.value} }${item.media ? `  [${item.media}]` : ''}`);
    if (item.values == null) lines.push(`    -> ${item.tokens.join(', ')}: converta o valor à mão ("${item.value}" não tem tradução direta)`);
    else for (const [token, value] of Object.entries(item.values)) lines.push(`    -> ${token}: '${value}'`);
    lines.push(`       ${item.note}`);
  }
  if (Object.keys(result.theme).length > 0) {
    lines.push('', 'Trecho para o arquivo de tema (dentro de defineSmzTheme):', ...renderPlain(result.theme, '  ').split('\n').map((line, index) => (index === 0 ? `  ${line}` : line)));
  }
  lines.push('', `Variáveis legadas: ${result.variables.length}`);
  for (const item of result.variables) {
    const uses = [item.reads > 0 ? `lida ${item.reads}x` : null, item.definitions > 0 ? `definida ${item.definitions}x` : null].filter(Boolean).join(', ');
    const target = item.kind === 'channels' ? `no tema: ${item.token}` : `no tema: {${item.token}}${item.css != null ? `; em CSS: ${item.css}` : ''}`;
    lines.push(`  ${item.name} (${uses}) -> ${target}${item.note != null ? `  (${item.note})` : ''}`);
  }
  lines.push('', `Utilitários Tailwind legados: ${result.utilities.length}`);
  for (const item of result.utilities) lines.push(`  ${item.name} (${item.uses}x) -> ${item.replacement}`);
  if (result.unmappedVariables.length > 0) {
    lines.push('', `Variáveis lidas sem equivalente no mapa: ${result.unmappedVariables.length}`);
    for (const item of result.unmappedVariables) lines.push(`  ${item.name} (${item.reads}x)`);
  }
  lines.push('', `Regras lidas: ${result.rules}; sem sugestão: ${result.unmatchedRules} (seguem como CSS do app).`, 'Nada foi alterado: aplique as sugestões no arquivo de tema e remova as regras correspondentes.');

  return lines.join('\n');
}

// ------------------------------------------------------------------------------------------------- apply

function tokenize(source) {
  const tokens = [];
  let index = 0;
  const push = (type, value, start, end) => tokens.push({ type, value, start, end });
  while (index < source.length) {
    const char = source[index];
    const next = source[index + 1];
    if (/\s/.test(char)) index += 1;
    else if (char === '/' && next === '/') {
      const end = source.indexOf('\n', index);
      index = end === -1 ? source.length : end;
    } else if (char === '/' && next === '*') {
      const end = source.indexOf('*/', index + 2);
      index = end === -1 ? source.length : end + 2;
    } else if (char === '"' || char === "'" || char === '`') {
      let end = index + 1;
      let value = '';
      let substitution = false;
      while (end < source.length && source[end] !== char) {
        if (source[end] === '\\') {
          const escaped = source[end + 1];
          value += escaped === 'n' ? '\n' : escaped === 't' ? '\t' : escaped;
          end += 2;
        } else {
          if (char === '`' && source[end] === '$' && source[end + 1] === '{') substitution = true;
          value += source[end];
          end += 1;
        }
      }
      push(substitution ? 'template' : 'string', value, index, end + 1);
      index = end + 1;
    } else if (/[0-9]/.test(char) || (char === '.' && /[0-9]/.test(next ?? ''))) {
      const match = /^(0[xX][0-9a-fA-F]+|\d*\.?\d+(?:[eE][+-]?\d+)?)/.exec(source.slice(index));
      push('number', Number(match[0]), index, index + match[0].length);
      index += match[0].length;
    } else if (/[A-Za-z_$]/.test(char)) {
      const match = /^[\w$]+/.exec(source.slice(index));
      push('ident', match[0], index, index + match[0].length);
      index += match[0].length;
    } else if (source.startsWith('...', index)) {
      push('punct', '...', index, index + 3);
      index += 3;
    } else {
      push('punct', char, index, index + 1);
      index += 1;
    }
  }

  return tokens;
}

class Refusal extends Error {}

const refuse = (reason) => {
  throw new Refusal(`o arquivo de tema não é um literal simples de defineSmzTheme: ${reason}. Aplique as alterações à mão ou simplifique o arquivo.`);
};

/** Constantes de topo com valor literal: `const WINE = '#970c10';`. Só elas podem ser referenciadas dentro do literal. */
function topLevelConstants(tokens) {
  const constants = new Map();
  let depth = 0;
  for (let index = 0; index < tokens.length; index += 1) {
    const token = tokens[index];
    if (token.type === 'punct' && '{(['.includes(token.value)) depth += 1;
    else if (token.type === 'punct' && '})]'.includes(token.value)) depth -= 1;
    if (depth !== 0 || token.type !== 'ident' || token.value !== 'const') continue;
    const [name, equals, first, second, third] = tokens.slice(index + 1, index + 6);
    if (name?.type !== 'ident' || equals?.value !== '=' || first == null) continue;
    const negative = first.type === 'punct' && first.value === '-' && second?.type === 'number';
    const literal = negative ? second : first;
    const after = negative ? third : second;
    const ends = after == null || (after.type === 'punct' && after.value === ';') || after.type === 'ident';
    if (!ends) continue;
    if (literal.type === 'string') constants.set(name.value, literal.value);
    else if (literal.type === 'number') constants.set(name.value, negative ? -literal.value : literal.value);
  }

  return constants;
}

function parseObject(tokens, start, constants, source, isRoot) {
  const node = objectNode();
  let index = start + 1;
  const at = () => tokens[index] ?? refuse('fim de arquivo dentro do objeto');
  while (!(at().type === 'punct' && at().value === '}')) {
    const keyToken = at();
    if (keyToken.type === 'punct' && keyToken.value === '...') refuse('usa spread (`...`)');
    if (keyToken.type === 'punct' && keyToken.value === '[') refuse('usa chave computada');
    if (!['ident', 'string', 'number'].includes(keyToken.type)) refuse(`chave inesperada perto de "${source.slice(keyToken.start, keyToken.start + 20)}"`);
    const key = String(keyToken.value);
    index += 1;
    if (!(at().type === 'punct' && at().value === ':')) refuse(`a propriedade "${key}" não tem valor literal (propriedade abreviada ou método)`);
    index += 1;
    const valueToken = at();
    let value;
    if (isRoot && key === 'extends') {
      // O tema estendido fica como está no código: um identificador ou acesso a membro (`smzPresets.default`).
      let end = index;
      while (tokens[end] != null && (tokens[end].type === 'ident' || (tokens[end].type === 'punct' && tokens[end].value === '.'))) end += 1;
      if (end === index) refuse('`extends` precisa ser um identificador');
      value = { type: 'raw', code: source.slice(valueToken.start, tokens[end - 1].end) };
      index = end;
    } else if (valueToken.type === 'punct' && valueToken.value === '{') {
      const parsed = parseObject(tokens, index, constants, source, false);
      value = parsed.node;
      index = parsed.end + 1;
    } else if (valueToken.type === 'string' || valueToken.type === 'number') {
      value = literalNode(valueToken.value);
      index += 1;
    } else if (valueToken.type === 'punct' && valueToken.value === '-' && tokens[index + 1]?.type === 'number') {
      value = literalNode(-tokens[index + 1].value);
      index += 2;
    } else if (valueToken.type === 'ident' && ['true', 'false'].includes(valueToken.value)) {
      value = literalNode(valueToken.value === 'true');
      index += 1;
    } else if (valueToken.type === 'ident' && constants.has(valueToken.value)) {
      value = { type: 'ident', name: valueToken.value, value: constants.get(valueToken.value) };
      index += 1;
    } else if (valueToken.type === 'template') refuse(`"${key}" usa template com \${…}`);
    else if (valueToken.type === 'ident') refuse(`"${key}" recebe "${valueToken.value}", que não é uma constante literal declarada no arquivo`);
    else refuse(`"${key}" tem um valor que não é literal (array, chamada ou expressão)`);
    const after = at();
    if (after.type === 'punct' && after.value === ',') index += 1;
    else if (!(after.type === 'punct' && after.value === '}')) refuse(`"${key}" tem uma expressão, e não um literal`);
    const existing = node.entries.findIndex((entry) => entry.key === key);
    if (existing !== -1) node.entries.splice(existing, 1);
    node.entries.push({ key, value });
  }

  return { node, end: index };
}

/**
 * Lê um arquivo de tema sem executá-lo. Aceita uma única chamada `defineSmzTheme({ … })` cujo argumento é um objeto
 * literal de strings, números, booleanos e objetos; valores podem citar constantes literais de topo, e `extends`
 * pode citar um identificador. Qualquer outra coisa é recusada.
 */
export function parseThemeSource(source) {
  const tokens = tokenize(source);
  const calls = tokens.map((token, index) => ({ token, index })).filter(({ token, index }) => token.type === 'ident' && token.value === 'defineSmzTheme' && tokens[index + 1]?.value === '(');
  if (calls.length === 0) refuse('não há chamada a defineSmzTheme(...)');
  if (calls.length > 1) refuse('há mais de uma chamada a defineSmzTheme(...)');
  const open = calls[0].index + 2;
  if (!(tokens[open]?.type === 'punct' && tokens[open].value === '{')) refuse('o argumento de defineSmzTheme não é um objeto literal');
  const constants = topLevelConstants(tokens);
  const { node, end } = parseObject(tokens, open, constants, source, true);
  let close = end + 1;
  if (tokens[close]?.value === ',') close += 1;
  if (tokens[close]?.value !== ')') refuse('defineSmzTheme recebe mais de um argumento');
  const lineStart = source.lastIndexOf('\n', tokens[calls[0].index].start) + 1;
  const indent = /^[ \t]*/.exec(source.slice(lineStart))[0];

  return { tree: node, start: tokens[open].start, end: tokens[end].end, indent };
}

function resolveIdentifiers(node) {
  if (node.type === 'object') return { type: 'object', entries: node.entries.map((entry) => ({ key: entry.key, value: resolveIdentifiers(entry.value) })) };

  return node.type === 'ident' ? literalNode(node.value) : node;
}

/**
 * Aplica um JSON de sobrescritas (o que o editor de tema exporta) a um arquivo de tema e devolve o novo texto.
 * `patch`: `{ name?, overrides: { '<caminho>': string | { light?, dark? } } }`.
 * Só o objeto de `defineSmzTheme` é reescrito; o resto do arquivo fica igual. Comentários dentro do objeto se perdem.
 */
export function applyThemePatch(source, patch, { engine }) {
  if (patch == null || typeof patch !== 'object' || patch.overrides == null || typeof patch.overrides !== 'object' || Array.isArray(patch.overrides)) {
    throw new Error('o JSON precisa ter a forma { "name"?: string, "overrides": { "<caminho do token>": string | { "light"?: string, "dark"?: string } }, "density"?: "compact" | "normal" | "comfortable", "base"?: { "scale": number } }.');
  }
  if (patch.name != null && typeof patch.name !== 'string') throw new Error('"name" precisa ser texto.');
  const problems = [];
  if (patch.density != null && !DENSITIES.includes(patch.density)) problems.push(`"density" precisa ser ${DENSITIES.map((density) => `"${density}"`).join(', ')}`);
  if (patch.base != null && (typeof patch.base !== 'object' || Array.isArray(patch.base) || Object.keys(patch.base).some((key) => key !== 'scale'))) {
    problems.push('"base" aceita só { "scale": número }');
  }
  const scale = patch.base != null && typeof patch.base === 'object' ? patch.base.scale : undefined;
  if (scale != null && (typeof scale !== 'number' || !Number.isFinite(scale) || scale <= 0)) problems.push('"base.scale" precisa ser um número maior que zero');
  const changes = [];
  for (const [path, raw] of Object.entries(patch.overrides)) {
    const item = engine.smzFindToken(path);
    if (item == null) {
      problems.push(`token desconhecido: "${path}"`);
      continue;
    }
    const isScalar = typeof raw === 'string' || typeof raw === 'number';
    const isModes = raw != null && typeof raw === 'object' && !Array.isArray(raw) && Object.keys(raw).length > 0
      && Object.entries(raw).every(([mode, value]) => MODES.includes(mode) && (typeof value === 'string' || typeof value === 'number'));
    if (!isScalar && !isModes) {
      problems.push(`valor inválido em "${path}": use um texto ou { "light"?: texto, "dark"?: texto }`);
      continue;
    }
    changes.push({ item, path, value: isScalar ? String(raw) : null, modes: isScalar ? null : Object.fromEntries(Object.entries(raw).map(([mode, value]) => [mode, String(value)])) });
  }
  if (problems.length > 0) throw new Error(problems.join('; '));

  const parsed = parseThemeSource(source);
  const root = parsed.tree;
  for (const change of changes) {
    const layer = LAYER_KEYS[change.item.layer];
    const segments = change.path.split('.');
    const same = change.modes != null && change.modes.light != null && change.modes.light === change.modes.dark;
    if (change.value != null || same) {
      for (const mode of MODES) deletePath(root, [layer, mode, ...segments]);
      setPath(root, [layer, ...segments], literalNode(change.value ?? change.modes.light));
    } else {
      for (const [mode, value] of Object.entries(change.modes)) setPath(root, [layer, mode, ...segments], literalNode(value));
      if (change.modes.light != null && change.modes.dark != null) deletePath(root, [layer, ...segments]);
    }
  }
  // Densidade e escala não são tokens: ficam em `density` e `base.scale` do arquivo de tema.
  if (patch.density != null) setPath(root, ['density'], literalNode(patch.density));
  if (scale != null) setPath(root, ['base', 'scale'], literalNode(scale));
  if (patch.name != null) {
    if (child(root, 'name') != null) setPath(root, ['name'], literalNode(patch.name));
    else root.entries.unshift({ key: 'name', value: literalNode(patch.name) });
  }
  orderLayers(root);
  validateDefinition(engine, resolveIdentifiers(root), patch.name ?? 'tema');

  return { source: source.slice(0, parsed.start) + renderNode(root, parsed.indent) + source.slice(parsed.end), applied: changes.map((change) => change.path) };
}

export { Refusal as SmzThemeRefusal };
