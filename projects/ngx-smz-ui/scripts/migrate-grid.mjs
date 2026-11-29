#!/usr/bin/env node
/**
 * Codemod do grid legado (ng-smz#29): traduz `grid`/`grid-nogutter`/`col`/`col-N`/`col-fixed`/`col-offset-N`/`flex-gap-N`
 * e aliases Prime (`p-grid`, `p-col-*`, `p-fluid`, `ui-fluid`) para utilitarios do Tailwind com a MESMA geometria.
 *
 * Decisao por conteiner (classe `grid` sem `grid-cols-*`), olhando os filhos diretos:
 *   - so `col-N`/`col-offset-N`            -> `grid grid-cols-12` + `col-span-N` (gap conforme o gutter)
 *   - qualquer `col`/`col-fixed` (preenche) -> `flex flex-wrap`; `col` -> `flex-1 min-w-0`, `col-fixed` -> `flex-none`,
 *                                              `col-N` -> `w-N/12 flex-none` (percentual continua exato em flex)
 *   - sem filhos de coluna                  -> `flex flex-wrap` (era so uma linha flex com gutter)
 *
 * Gutter (o que o legado fazia e como fica igual):
 *   - `grid-nogutter`            : nada.
 *   - `grid` puro                : colunas com padding 0,5rem e conteiner com margem -0,5rem so em cima/esquerda/direita
 *                                  (a borda de baixo nunca foi compensada). Grid: `gap-4 pb-2`. Flex: `-mt-2 -mx-2` + `p-2` nas colunas.
 *   - `flex-gap-N` (N=1,2,4)     : padding em TODOS os filhos + margem negativa nos 4 lados = gap de 2N unidades,
 *                                  somado a um `gap-G` que ja exista (gap-G + 2N).
 *
 * Orfaos (coluna fora de conteiner legado): `col` -> `flex-1 basis-0 p-2`; `col-N` -> `w-N/12 flex-none p-2`
 * (em input/textarea/select ou com smzInputText/smzTextarea so `py-2`, porque o px vem da diretiva).
 *
 * Uma unica edicao por elemento, por offset no texto original (nada e reserializado). Templates inline em TS
 * (`template: \`...\``) sao tratados como HTML; strings TS com lista de classes sao traduzidas token a token.
 *
 * Uso: node scripts/migrate-grid.mjs <pasta|arquivo>... [--write] [--report out.json] [--exclude <trecho-do-caminho>]...
 *      [--mark <classe>] (token em todo conteiner convertido, para portar CSS do app keyed em `.grid`)
 *      [--own-padding a,b] (filhos cujo CSS do app define padding proprio: gutter vira so `-mt-2 -mx-2`)
 *      Arquivos com o comentario `grid-migration: skip` nunca sao alterados.
 */
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const args = process.argv.slice(2);
const write = args.includes('--write');
const reportIndex = args.indexOf('--report');
const reportPath = reportIndex >= 0 ? args[reportIndex + 1] : null;
/** `--exclude <trecho>` (repetivel): arquivos cujo caminho contenha o texto nao sao tocados. */
const excludes = args.flatMap((arg, index) => (arg === '--exclude' && args[index + 1] ? [args[index + 1].split(String.fromCharCode(92)).join('/')] : []));
/** `--mark <classe>`: token acrescentado a todo conteiner convertido (ex.: `app-row`, para portar CSS do app keyed em `.grid`). */
const markIndex = args.indexOf('--mark');
const markToken = markIndex >= 0 ? args[markIndex + 1] : null;
/** `--own-padding a,b`: classes de filhos cujo CSS do app define padding proprio (anulava o do `.col`); o gutter legado vira so `-mt-2 -mx-2`. */
const ownPaddingIndex = args.indexOf('--own-padding');
const ownPadding = new Set(ownPaddingIndex >= 0 ? args[ownPaddingIndex + 1].split(',').map((t) => t.trim()).filter(Boolean) : []);
const valueFlags = new Set(['--report', '--exclude', '--mark', '--own-padding']);
const targets = args.filter((arg, index) => !arg.startsWith('--') && !valueFlags.has(args[index - 1]));
/** Um arquivo com este comentario em qualquer lugar nunca e alterado (ex.: modelos com ids 'col-N' persistidos). */
const SKIP_MARKER = 'grid-migration: skip';
if (targets.length === 0) {
  console.error('Uso: node scripts/migrate-grid.mjs <pasta|arquivo>... [--write] [--report out.json]');
  process.exit(2);
}

const ignoredDirs = new Set(['node_modules', 'dist', 'out-tsc', '.angular', '.git', '__geometry__', '__screenshots__']);
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const BP = '(?:sm:|md:|lg:|xl:)?';
const RX = {
  grid: new RegExp(`^${BP}grid$`),
  nogutter: new RegExp(`^${BP}grid-nogutter$`),
  colN: new RegExp(`^(${BP})col-(\\d{1,2})$`),
  col: new RegExp(`^${BP}col$`),
  colFixed: new RegExp(`^${BP}col-fixed$`),
  offset: new RegExp(`^(${BP})col-offset-(\\d{1,2})$`),
  flexGap: /^flex-gap-([124])$/,
  gap: /^gap-(\d{1,2})$/,
  prime: /^(p-grid|p-fluid|ui-fluid|p-col(?:-\d{1,2}|-nogutter)?)$/,
  tailwindGrid: new RegExp(`^${BP}grid-(?:cols|rows|flow)-`),
  anyLegacy: new RegExp(`^${BP}(?:grid|grid-nogutter|col|col-fixed|col-\\d{1,2}|col-offset-\\d{1,2})$|^flex-gap-[124]$|^(p-grid|p-fluid|ui-fluid|p-col(?:-\\d{1,2}|-nogutter)?)$`),
};

/* ------------------------------------------------------------------ parser minimo de templates Angular */

function parseTemplate(html) {
  const elements = [];
  const stack = [];
  let i = 0;
  const n = html.length;
  while (i < n) {
    const lt = html.indexOf('<', i);
    if (lt < 0) break;
    if (html.startsWith('<!--', lt)) { const close = html.indexOf('-->', lt); i = close < 0 ? n : close + 3; continue; }
    if (html[lt + 1] === '/') {
      const gt = html.indexOf('>', lt);
      const tag = html.slice(lt + 2, gt).trim().toLowerCase();
      for (let s = stack.length - 1; s >= 0; s -= 1) if (stack[s].tag === tag) { stack.length = s; break; }
      i = gt + 1;
      continue;
    }
    const m = /^<([a-zA-Z][\w:.-]*)/.exec(html.slice(lt, lt + 80));
    if (!m) { i = lt + 1; continue; }
    const tag = m[1].toLowerCase();
    let j = lt + m[0].length;
    let quote = null;
    let classAttr = null;
    let dynamicClass = false;
    let inputLike = /^(input|textarea|select)$/.test(tag);
    while (j < n) {
      const ch = html[j];
      if (quote) { if (ch === quote) quote = null; j += 1; continue; }
      if (ch === '"' || ch === '\'') { quote = ch; j += 1; continue; }
      if (ch === '>') break;
      if (/\s/.test(html[j - 1])) {
        const rest = html.slice(j, j + 24);
        const cm = /^class\s*=\s*(["'])/.exec(rest);
        if (cm) {
          const vs = j + cm[0].length;
          const ve = html.indexOf(cm[1], vs);
          classAttr = { valueStart: vs, valueEnd: ve, value: html.slice(vs, ve) };
          j = ve + 1;
          continue;
        }
        if (/^(\[ngClass\]|\[class(\.[^\]]+)?\]|ngClass\s*=)/.test(rest)) dynamicClass = true;
        if (/^(smzInputText|smzTextarea)\b/.test(rest)) inputLike = true;
      }
      j += 1;
    }
    const selfClosing = html[j - 1] === '/' || VOID.has(tag);
    const usesTemplatePipe = /setTemplateClasses/.test(html.slice(lt, j));
    const el = { tag, start: lt, end: j + 1, classAttr, dynamicClass, inputLike, usesTemplatePipe, tagText: html.slice(lt, j + 1), parent: stack[stack.length - 1] ?? null, children: [] };
    if (classAttr && /\{\{/.test(classAttr.value)) el.dynamicClass = true;
    // ng-template/ng-container nao geram caixa: para o layout, os filhos deles pertencem ao primeiro ancestral com caixa
    let boxParent = el.parent;
    while (boxParent && /^(ng-template|ng-container)$/.test(boxParent.tag)) boxParent = boxParent.parent;
    el.boxParent = boxParent;
    if (boxParent && !/^(ng-template|ng-container)$/.test(tag)) boxParent.children.push(el);
    elements.push(el);
    if (!selfClosing) stack.push(el);
    i = j + 1;
  }
  return elements;
}

/* ------------------------------------------------------------------ regras */

const tokensOf = (value) => value.split(/\s+/).filter(Boolean);
const isLegacyContainer = (tokens) => tokens.some((t) => RX.grid.test(t)) && !tokens.some((t) => RX.tailwindGrid.test(t));
const isSpanChild = (tokens) => tokens.some((t) => RX.colN.test(t) || RX.offset.test(t));
const isFillChild = (tokens) => tokens.some((t) => RX.col.test(t) || RX.colFixed.test(t));
const colsClass = (prefix, value, mode) => {
  const v = Math.min(12, Math.max(1, Number(value)));
  return mode === 'grid' ? `${prefix}col-span-${v}` : `${prefix}w-${v === 12 ? 'full' : `${v}/12`}`;
};
/** Remove repetidos e resolve `flex-none` (do col-N legado) contra um flex-1/flex-auto/grow ja presente: no legado o Tailwind
 *  (important nos presets) vencia o `flex: 0 0 auto` do `.col-N`, entao o `flex-none` nao pode ser adicionado. */
const dedupe = (tokens) => {
  const unique = tokens.filter((t, i) => tokens.indexOf(t) === i);
  return unique.some((t) => /^(flex-1|flex-auto|flex-initial|grow|grow-0|shrink|shrink-0|basis-)/.test(t)) ? unique.filter((t) => t !== 'flex-none') : unique;
};

/** `flex-gap-N` (padding nos filhos + margem negativa) num conteiner flex equivale a somar 2N ao `gap-G` existente. */
function mergeFlexGap(out) {
  const fgIndex = out.findIndex((t) => RX.flexGap.test(t));
  if (fgIndex < 0) return;
  const units = Number(RX.flexGap.exec(out[fgIndex])[1]) * 2;
  out.splice(fgIndex, 1);
  const gIndex = out.findIndex((t) => RX.gap.test(t));
  const existing = gIndex >= 0 ? Number(RX.gap.exec(out[gIndex])[1]) : 0;
  if (gIndex >= 0) out.splice(gIndex, 1);
  out.push(`gap-${existing + units}`);
}

/** { kind: 'none' | 'legacy' | 'flexgap', units: gutter em unidades Tailwind (0.25rem) a somar ao gap } */
function gutterOf(tokens) {
  const fg = tokens.map((t) => RX.flexGap.exec(t)).find(Boolean);
  if (fg) return { kind: 'flexgap', units: Number(fg[1]) * 2 };
  if (tokens.some((t) => RX.nogutter.test(t))) return { kind: 'none', units: 0 };
  return { kind: 'legacy', units: 4 };
}

function containerTokens(tokens, mode, gutter, ownPaddingChildren = false) {
  const out = [];
  let gap = null;
  for (const t of tokens) {
    if (RX.grid.test(t)) { out.push(mode === 'grid' ? 'grid grid-cols-12' : 'flex flex-wrap'); continue; }
    // o `.grid` legado impunha `flex-wrap: wrap !important`: um flex-nowrap/flex-wrap(-reverse) escrito junto nunca teve efeito
    if (/^(?:sm:|md:|lg:|xl:)?flex-(nowrap|wrap|wrap-reverse)$/.test(t)) continue;
    if (RX.nogutter.test(t) || RX.flexGap.test(t) || RX.prime.test(t)) continue;
    const g = RX.gap.exec(t);
    if (g) { gap = Number(g[1]); continue; }
    out.push(t);
  }
  const explicitMargin = out.some((t) => /^-?m[xytblr]?-/.test(t));
  const explicitPadding = out.some((t) => /^p[yb]?-/.test(t));
  const total = (gap ?? 0) + (gutter.kind === 'legacy' && mode === 'grid' && !ownPaddingChildren ? gutter.units : 0);
  if (total > 0) out.push(`gap-${total}`);
  if (gutter.kind === 'flexgap') {
    // o `margin: -N !important` do flex-gap vencia qualquer m-* do Tailwind: substitui
    const kept = out.filter((t) => !/^-?m[xytblr]?-/.test(t));
    out.length = 0; out.push(...kept, `-m-${gutter.units / 2}`);
  } else if (gutter.kind === 'legacy') {
    // `.grid` legado: margem -0,5rem (nao-important) so em cima/esquerda/direita; um m-* explicito do Tailwind vencia
    if (ownPaddingChildren) { if (!explicitMargin) out.push('-mt-2', '-mx-2'); } // filhos com padding proprio: nao havia gutter de 1rem, so a margem negativa
    else if (mode === 'grid') { if (!explicitPadding) out.push('pb-2'); }
    else if (!explicitMargin) out.push('-mt-2', '-mx-2');
  }
  if (markToken && !out.includes(markToken)) out.push(markToken);
  return out;
}

function childTokens(tokens, mode, gutter) {
  const out = [];
  let column = false;
  const hasOwnPadding = tokens.some((t) => ownPadding.has(t));
  for (const t of tokens) {
    const cn = RX.colN.exec(t);
    if (cn) { out.push(colsClass(cn[1], cn[2], mode)); if (mode === 'flex') out.push('flex-none'); column = true; continue; }
    const off = RX.offset.exec(t);
    if (off) { out.push(`${off[1]}col-start-${Number(off[2]) + 1}`); continue; }
    if (RX.col.test(t)) { if (mode === 'flex') out.push('flex-1'); column = true; continue; } // min-width auto do legado: nao por min-w-0
    if (RX.colFixed.test(t)) { out.push('flex-none'); column = true; continue; }
    if (RX.prime.test(t)) continue;
    out.push(t);
  }
  if (gutter.kind === 'legacy' && mode === 'flex' && column && !hasOwnPadding && !out.some((t) => /^p[xy]?-\d/.test(t))) out.push('p-2');
  if (gutter.kind === 'flexgap' && !out.some((t) => /^p[xy]?-\d/.test(t))) out.push(`p-${gutter.units / 2}`); // `flex-gap-N > *` dava padding N a TODOS os filhos
  if (mode === 'grid' && !out.includes('min-w-0')) out.push('min-w-0');
  return dedupe(out);
}

/** Orfao: `col`/`col-N` fora de conteiner legado (o legado dava padding 0,5rem e largura/flex). */
function orphanTokens(tokens, inputLike, noPadding = false) {
  const out = [];
  let touched = false;
  let column = false; // so colunas orfas tinham padding 0,5rem no legado
  let flexGapUnits = 0;
  for (const t of tokens) {
    const cn = RX.colN.exec(t);
    if (cn) { out.push(colsClass(cn[1], cn[2], 'flex'), 'flex-none'); touched = true; column = true; continue; }
    if (RX.col.test(t)) { out.push('flex-1', 'basis-0'); touched = true; column = true; continue; }
    if (RX.colFixed.test(t)) { out.push('flex-none'); touched = true; column = true; continue; }
    if (RX.prime.test(t)) { touched = true; continue; }
    if (RX.nogutter.test(t)) { out.push('m-0'); touched = true; continue; } // sem `.grid`, so a margem 0 tinha efeito
    const fg = RX.flexGap.exec(t);
    if (fg) { flexGapUnits = Number(fg[1]) * 2; touched = true; continue; }
    out.push(t);
  }
  if (!touched) return null;
  if (flexGapUnits > 0) out.push(`-m-${flexGapUnits / 2}`); // conteiner flex-gap-N sem `grid`: a margem; os filhos recebem p-N no passo 1
  const paddingZeroedByCss = tokens.includes('input_inner__wrapper'); // smz-general-styles: padding 0 nesses wrappers
  if (column && !paddingZeroedByCss && !noPadding && !out.some((t) => /^p[xy]?-\d/.test(t))) out.push(inputLike ? 'py-2' : 'p-2');
  return dedupe(out);
}

/**
 * Grid so quando TODOS os filhos com caixa sao colunas `col-N` (ng-container/ng-template nao geram caixa). Um filho sem
 * coluna, numa grade de 12, ocuparia 1/12; em flex ocupava a largura do conteudo. Qualquer duvida -> flex (sempre exato).
 */
function decide(el) {
  const boxed = el.children.filter((k) => !/^(ng-container|ng-template|ng-content)$/.test(k.tag));
  const dynamic = el.dynamicClass || el.children.some((k) => k.dynamicClass);
  if (el.children.length === 0) return { mode: null, reason: 'conteiner sem filhos no template (conteudo projetado/dinamico)' };
  const allSpans = boxed.length > 0 && boxed.every((k) => k.classAttr && isSpanChild(tokensOf(k.classAttr.value)) && !isFillChild(tokensOf(k.classAttr.value)));
  // justify-center/end/between no flex-wrap centra/distribui colunas que nao somam 12; em CSS Grid nao. Fica flex (exato).
  const justified = tokensOf(el.classAttr.value).some((t) => /^(?:sm:|md:|lg:|xl:)?justify-(center|end|between|around|evenly)$/.test(t));
  // filho com `| setTemplateClasses` recebe `col-span-N` em runtime (21.10): o pai TEM de ser grid grid-cols-12
  const templatePipe = boxed.some((k) => k.usesTemplatePipe);
  if (templatePipe) {
    return { mode: 'grid', reason: justified ? 'filho usa setTemplateClasses (exige grid-cols-12) mas o conteiner tem justify-*: conferir alinhamento' : 'filho usa setTemplateClasses: pai convertido para grid-cols-12', warn: true };
  }
  const mode = allSpans && !justified && !el.children.some((k) => k.dynamicClass && !k.classAttr) ? 'grid' : 'flex';
  return { mode, reason: dynamic ? 'classes dinamicas ([ngClass]) no conteiner ou filhos: conferir' : '', warn: dynamic };
}

/** Strings TS com lista de classes (styleClass, setLayout de cards...): sem contexto de conteiner, traduz como flex/nogutter. */
function translateClassString(value) {
  const tokens = tokensOf(value);
  if (!tokens.some((t) => RX.anyLegacy.test(t) && !(RX.grid.test(t) && tokens.some((u) => RX.tailwindGrid.test(u))))) return null;
  const tailwindGrid = tokens.some((t) => RX.tailwindGrid.test(t)); // `grid grid-cols-12` ja e Tailwind: nao mexer no `grid`
  const out = [];
  for (const t of tokens) {
    if (RX.grid.test(t)) { if (tailwindGrid) out.push(t); else out.push('flex', 'flex-wrap'); continue; }
    if (RX.nogutter.test(t) || RX.prime.test(t)) continue;
    const cn = RX.colN.exec(t);
    if (cn) { out.push(colsClass(cn[1], cn[2], 'flex'), 'flex-none'); continue; }
    if (RX.col.test(t)) { out.push('flex-1'); continue; }
    if (RX.colFixed.test(t)) { out.push('flex-none'); continue; }
    const fg = RX.flexGap.exec(t);
    if (fg) { out.push(`gap-${Number(fg[1]) * 2}`); continue; }
    out.push(t);
  }
  const leading = /^\s*/.exec(value)[0];
  const trailing = /\s*$/.exec(value)[0];
  return leading + dedupe(out).join(' ') + trailing;
}

/* ------------------------------------------------------------------ aplicacao */

function migrateHtml(html, fileLabel, report) {
  const elements = parseTemplate(html);
  const planned = new Map(); // el -> tokens finais (uma unica edicao por elemento)
  const lineOf = (el) => html.slice(0, el.start).split('\n').length;
  const containers = new Set();

  // 1) filhos de conteineres legados
  for (const el of elements) {
    if (!el.classAttr) continue;
    const tokens = tokensOf(el.classAttr.value);
    if (!isLegacyContainer(tokens) && !tokens.some((t) => RX.flexGap.test(t))) continue;
    const { mode, reason, warn } = decide(el);
    if (!mode) { report.manual.push({ file: fileLabel, line: lineOf(el), classes: el.classAttr.value, reason }); continue; }
    if (warn) report.review.push({ file: fileLabel, line: lineOf(el), classes: el.classAttr.value, reason });
    const gutter = gutterOf(tokens);
    if (tokens.some((t) => /^(?:sm:|md:|lg:|xl:)?flex-(nowrap|wrap-reverse)$/.test(t))) {
      report.review.push({ file: fileLabel, line: lineOf(el), classes: el.classAttr.value, reason: 'tinha flex-nowrap/flex-wrap-reverse anulado pelo `.grid` legado (wrap !important): removido para manter o comportamento; se nowrap era o desejado, reponha e meça' });
    }
    containers.add(el);
    el.mode = mode;
    el.gutter = gutter;
    const columnKids = el.children.filter((k) => k.classAttr && (isSpanChild(tokensOf(k.classAttr.value)) || isFillChild(tokensOf(k.classAttr.value))));
    el.ownPaddingChildren = ownPadding.size > 0 && columnKids.length > 0 && columnKids.every((k) => tokensOf(k.classAttr.value).some((t) => ownPadding.has(t)));
    for (const kid of el.children) {
      if (/^(ng-container|ng-template|ng-content)$/.test(kid.tag)) continue;
      if (!kid.classAttr) {
        if (gutter.kind === 'flexgap') report.manual.push({ file: fileLabel, line: lineOf(kid), classes: `<${kid.tag}>`, reason: 'filho de flex-gap-N sem atributo class: precisa de p-N a mao' });
        continue;
      }
      const kt = tokensOf(kid.classAttr.value);
      if (gutter.kind !== 'flexgap' && !isSpanChild(kt) && !isFillChild(kt) && !kt.some((t) => RX.prime.test(t))) continue;
      planned.set(kid, childTokens(kt, mode, gutter));
    }
    report.converted.push({ file: fileLabel, line: lineOf(el), mode, gutter: gutter.kind, from: el.classAttr.value });
  }
  // 1b) elemento com `| setTemplateClasses` cujo pai nao e conteiner legado nem grid-cols-12: nao da para corrigir sem ver o layout
  for (const el of elements) {
    if (!el.usesTemplatePipe) continue;
    const parent = el.boxParent;
    if (!parent || containers.has(parent)) continue;
    const parentTokens = parent.classAttr ? tokensOf(parent.classAttr.value) : [];
    if (parentTokens.some((t) => RX.tailwindGrid.test(t)) || /grid-cols-/.test(parent.tagText)) continue; // ja e grid (estatico ou em [ngClass])
    report.manual.push({ file: fileLabel, line: lineOf(el), classes: parent.classAttr?.value ?? `<${parent.tag}>`, reason: 'pai de elemento com setTemplateClasses precisa ser `grid grid-cols-12` (+ gap-4 se havia gutter)' });
  }
  // 2) o proprio conteiner (sobre o resultado de ser filho, se for o caso) e orfaos
  for (const el of elements) {
    if (!el.classAttr) continue;
    let base = planned.get(el) ?? tokensOf(el.classAttr.value);
    if (containers.has(el)) base = containerTokens(base, el.mode, el.gutter, el.ownPaddingChildren);
    const atRoot = !el.boxParent; // raiz do template: o pai esta noutro componente (quase sempre um `grid-nogutter`, sem padding)
    const orphan = orphanTokens(base, el.inputLike); // sobras legadas (ex.: o proprio conteiner com `col-12`)
    if (orphan && atRoot && orphan.some((t) => /^(w-|flex-1$|basis-0$|flex-none$)/.test(t))) {
      report.review.push({ file: fileLabel, line: lineOf(el), classes: el.classAttr.value, reason: 'coluna na raiz do template: o padding (p-2) so vale se o pai, noutro componente, NAO for grid-nogutter; confira' });
    }
    if (orphan) {
      if (!planned.has(el) && !containers.has(el)) report.orphans.push({ file: fileLabel, line: lineOf(el), from: el.classAttr.value, to: orphan.join(' ') });
      base = orphan;
    }
    if (planned.has(el) || containers.has(el) || orphan) planned.set(el, base);
  }
  const edits = [];
  for (const [el, tokens] of planned) {
    const text = tokens.join(' ');
    if (text !== el.classAttr.value) edits.push({ start: el.classAttr.valueStart, end: el.classAttr.valueEnd, text });
  }
  // 3) strings de classe dentro de [ngClass]="..." / [class]="..." (chaves de objeto, ternarios)
  for (const m of html.matchAll(/\[(?:ngClass|class)\]\s*=\s*"([^"]*)"/g)) {
    const attrStart = m.index + m[0].indexOf('"') + 1;
    for (const sm of m[1].matchAll(/'([^']*)'/g)) {
      const translated = translateClassString(sm[1]);
      if (translated == null) continue;
      edits.push({ start: attrStart + sm.index + 1, end: attrStart + sm.index + 1 + sm[1].length, text: translated });
      report.strings.push({ file: fileLabel, line: html.slice(0, m.index).split('\n').length, from: sm[1], to: translated });
    }
  }
  edits.sort((a, b) => b.start - a.start);
  let out = html;
  for (const e of edits) out = out.slice(0, e.start) + e.text + out.slice(e.end);
  return out;
}

function migrateTs(src, fileLabel, report) {
  let out = src.replace(/(template\s*:\s*`)([\s\S]*?)(`)/g, (all, open, body, close) => open + migrateHtml(body, fileLabel, report) + close);
  // strings soltas com classes (fora dos templates inline)
  out = out.replace(/(["'])([^"'`\n]{1,240})\1/g, (all, q, value, offset, whole) => {
    if (/template\s*:\s*`[^`]*$/.test(whole.slice(0, offset))) return all;
    if (!/^[\w:\-\/\[\]. ]+$/.test(value) || /^(?:sm:|md:|lg:|xl:)?grid$/.test(value.trim())) return all;
    if (/^col-\d{1,2}$/.test(value.trim())) return all; // 'col-6' sozinho e ambiguo (setWidth de documentos, protocolo ui-spec): nao e classe
    const before = whole.slice(Math.max(0, offset - 60), offset);
    const linePrefix = whole.slice(whole.lastIndexOf('\n', offset) + 1, offset);
    if (/\/\/|^\s*\*|\/\*/.test(linePrefix)) return all; // dentro de comentario
    if (/[!=]==?\s*$/.test(before)) return all; // comparacao (x === 'col'), nao classe
    if (/\b(id|value|key|code)\s*:\s*$/.test(before)) return all; // dado/identificador persistido (ex.: opcoes de layout), nao classe
    if (/\|\s*$|export type|\brole\s*=|aria-/.test(before)) return all; // uniao de tipos (ex.: documents 'col-6'), nao e classe
    const translated = translateClassString(value);
    if (translated == null) return all;
    report.strings.push({ file: fileLabel, line: whole.slice(0, offset).split('\n').length, from: value, to: translated });
    return q + translated + q;
  });
  return out;
}

function migrateFile(file, root, report) {
  const label = relative(root, file).split(sep).join('/');
  if (excludes.some((text) => label.includes(text))) return;
  const src = readFileSync(file, 'utf8');
  if (src.includes(SKIP_MARKER)) { report.skipped.push(label); return; }
  const out = file.endsWith('.html') ? migrateHtml(src, label, report) : migrateTs(src, label, report);
  if (out !== src) {
    report.files.push(label);
    if (write) writeFileSync(file, out);
  }
}

function* walk(path) {
  const info = statSync(path);
  if (info.isFile()) { yield path; return; }
  for (const name of readdirSync(path)) {
    if (ignoredDirs.has(name)) continue;
    const full = join(path, name);
    if (statSync(full).isDirectory()) yield* walk(full);
    else if (name.endsWith('.html') || (name.endsWith('.ts') && !name.endsWith('.spec.ts') && !name.endsWith('.d.ts'))) yield full;
  }
}

const root = process.cwd();
const report = { files: [], converted: [], review: [], manual: [], orphans: [], strings: [], skipped: [] };
for (const target of targets) for (const file of walk(join(root, target))) migrateFile(file, root, report);

const byMode = report.converted.reduce((acc, c) => ({ ...acc, [`${c.mode}/${c.gutter}`]: (acc[`${c.mode}/${c.gutter}`] ?? 0) + 1 }), {});
if (report.skipped.length) console.log(`Ignorados por '${SKIP_MARKER}': ${report.skipped.join(', ')}`);
console.log(`${write ? 'Escritos' : 'Dry-run:'} ${report.files.length} arquivo(s); conteineres: ${report.converted.length} ${JSON.stringify(byMode)}; orfaos: ${report.orphans.length}; strings TS: ${report.strings.length}; revisar: ${report.review.length}; manuais: ${report.manual.length}`);
for (const m of report.manual) console.log(`  manual: ${m.file}:${m.line} [${m.classes}] ${m.reason}`);
if (reportPath) { writeFileSync(reportPath, JSON.stringify(report, null, 1) + '\n'); console.log(`Relatorio: ${reportPath}`); }
