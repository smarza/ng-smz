import { SMZ_TOKENS, SmzCatalogToken } from '@ngx-smz/ui-kit';

/**
 * Inspector of the theme editor: from an element of the page to the component tokens that style it.
 *
 * The element is identified by the nearest `data-smz-part` and by the component around it, which is read from what
 * the libraries already put in the DOM: the element name (`ui-select`, `smz-ui-table`, `app-topbar`), the directive
 * attribute (`smzButton`, `smzInputText`) or a hook class (`p-card`). Pure functions: the DOM is read through the
 * small `SmzThemeEditorInspectorNode` shape, which `Element` satisfies.
 */

/** The part of `Element` the resolution reads. */
export interface SmzThemeEditorInspectorNode {
  readonly tagName: string;
  readonly parentElement: SmzThemeEditorInspectorNode | null;
  getAttribute(name: string): string | null;
  getAttributeNames(): string[];
}

/** Tokens that share a path prefix: one part or one variant of the component. */
export interface SmzThemeEditorInspectionGroup {
  /** Path prefix (`select.option`, `button.solid`). */
  prefix: string;
  tokens: SmzCatalogToken[];
}

export interface SmzThemeEditorInspection<T extends SmzThemeEditorInspectorNode = SmzThemeEditorInspectorNode> {
  /** Element that carries the `data-smz-part` (the clicked element or an ancestor). */
  element: T;
  /** Value of `data-smz-part`. */
  part: string;
  /** Token group of the component (`select`, `datePicker`, `layout`). */
  component: string;
  /** Path prefix the tokens were taken from (`select`, `layout.topbar`). */
  scope: string;
  /** `true` when the tokens are the ones of the part; `false` when the part has none of its own and the whole scope is listed. */
  matchedPart: boolean;
  groups: SmzThemeEditorInspectionGroup[];
  /** Number of tokens in `groups`. */
  count: number;
}

const PART_ATTRIBUTE = 'data-smz-part';
/** Element name prefixes of the three libraries. `app-` is the layout shell (`app-topbar`). */
const TAG_PREFIXES = ['smz-ui-', 'smz-', 'ui-', 'app-'];
/** Directives that add behaviour to a host and do not make it a component of their own. */
const IGNORED_ATTRIBUTES = new Set(['smztooltip', 'smzripple', 'smzbadge', 'smzautofocus', 'smzstyleclass', 'smztemplate', 'smztheme', 'smzthememode', 'smzthemedensity']);
const HOOK_CLASS = /^(?:p|smz|ui)-([a-z][a-z0-9-]*)$/;
/** Components looked at, from the element up, for one that has tokens of the part. */
const MAX_COMPONENTS = 3;
const MIN_PREFIX = 3;

const normalize = (name: string): string => name.toLowerCase().replace(/[^a-z0-9]/g, '');

const camel = (name: string): string => name.replace(/-([a-z0-9])/g, (_, letter: string) => letter.toUpperCase());

interface Catalog {
  /** Component group by its normalized name. */
  groups: Map<string, string>;
  /** Tokens by component group. */
  byGroup: Map<string, SmzCatalogToken[]>;
  /** Second-level parts of the layout group by normalized name (`topbar` -> `layout.topbar`). */
  layoutParts: Map<string, string>;
}

const catalogs = new WeakMap<readonly SmzCatalogToken[], Catalog>();

function catalogOf(tokens: readonly SmzCatalogToken[]): Catalog {
  let catalog = catalogs.get(tokens);
  if (catalog != null) return catalog;
  catalog = { groups: new Map(), byGroup: new Map(), layoutParts: new Map() };
  for (const item of tokens) {
    if (item.layer !== 'component') continue;
    const segments = item.path.split('.');
    const group = segments[0];
    catalog.groups.set(normalize(group), group);
    const list = catalog.byGroup.get(group);
    if (list == null) catalog.byGroup.set(group, [item]);
    else list.push(item);
    if (group === 'layout' && segments.length > 2) catalog.layoutParts.set(normalize(segments[1]), `layout.${segments[1]}`);
  }
  catalogs.set(tokens, catalog);

  return catalog;
}

/** Nearest element, from the node up, that carries `data-smz-part`. */
export function smzThemeEditorFindPart<T extends SmzThemeEditorInspectorNode>(node: T | null): T | null {
  for (let current: SmzThemeEditorInspectorNode | null = node; current != null; current = current.parentElement) {
    const part = current.getAttribute(PART_ATTRIBUTE);
    if (part != null && part !== '') return current as T;
  }

  return null;
}

/** Group whose name is the candidate, or the longest one the candidate starts with (`inputtext` -> `input`). */
function matchGroup(candidate: string, catalog: Catalog): string | null {
  const exact = catalog.groups.get(candidate);
  if (exact != null) return exact;
  let best: string | null = null;
  let length = MIN_PREFIX - 1;
  for (const [name, group] of catalog.groups) {
    if (name.length > length && candidate.startsWith(name)) {
      best = group;
      length = name.length;
    }
  }

  return best;
}

/** Token scopes (`select`, `layout.topbar`) a node stands for, most specific first. */
function scopesOf(node: SmzThemeEditorInspectorNode, catalog: Catalog): string[] {
  const scopes: string[] = [];
  const add = (scope: string | null | undefined): void => {
    if (scope != null && !scopes.includes(scope)) scopes.push(scope);
  };
  const tag = node.tagName.toLowerCase();
  if (tag.includes('-')) {
    const prefix = TAG_PREFIXES.find((candidate) => tag.startsWith(candidate));
    const name = normalize(prefix == null ? tag : tag.slice(prefix.length));
    if (prefix === 'app-') add(catalog.layoutParts.get(name) ?? (name === 'layout' ? 'layout' : null));
    add(matchGroup(name, catalog));
  }
  for (const attribute of node.getAttributeNames()) {
    const name = attribute.toLowerCase();
    if (!name.startsWith('smz') || IGNORED_ATTRIBUTES.has(name)) continue;
    add(matchGroup(name.slice('smz'.length), catalog));
  }
  for (const name of (node.getAttribute('class') ?? '').split(/\s+/)) {
    const hook = HOOK_CLASS.exec(name);
    if (hook != null) add(catalog.groups.get(normalize(hook[1])));
  }

  return scopes;
}

function tokensIn(scope: string, catalog: Catalog): SmzCatalogToken[] {
  const group = scope.split('.')[0];
  const all = catalog.byGroup.get(group) ?? [];

  return scope === group ? all : all.filter((item) => item.path.startsWith(`${scope}.`));
}

function groupBy(tokens: readonly SmzCatalogToken[], prefixOf: (segments: string[]) => string): SmzThemeEditorInspectionGroup[] {
  const groups = new Map<string, SmzCatalogToken[]>();
  for (const item of tokens) {
    const prefix = prefixOf(item.path.split('.'));
    const list = groups.get(prefix);
    if (list == null) groups.set(prefix, [item]);
    else list.push(item);
  }

  return Array.from(groups, ([prefix, list]) => ({ prefix, tokens: list }));
}

/** Tokens of a part inside a scope: the ones with the part as a path segment (not the first, not the property). */
function partGroups(scope: string, part: string, catalog: Catalog): SmzThemeEditorInspectionGroup[] {
  const depth = scope.split('.').length;
  const indexOf = (segments: string[]): number => segments.findIndex((segment, index) => index >= depth && index < segments.length - 1 && segment === part);

  return groupBy(tokensIn(scope, catalog).filter((item) => indexOf(item.path.split('.')) >= 0), (segments) => segments.slice(0, indexOf(segments) + 1).join('.'));
}

/** Every token of a scope, grouped by the segment right after it (`button.solid`, `button.outlined`; loose properties under the scope itself). */
function scopeGroups(scope: string, catalog: Catalog): SmzThemeEditorInspectionGroup[] {
  const depth = scope.split('.').length;

  return groupBy(tokensIn(scope, catalog), (segments) => (segments.length > depth + 1 ? segments.slice(0, depth + 1).join('.') : scope));
}

/**
 * Component tokens that style an element: the ones of its `data-smz-part` in the nearest component that has them,
 * or every token of the nearest component when the part has none of its own (and for the part `root`).
 * `null` when the element is not inside a `data-smz-part`, or no component of the catalog is around it.
 */
export function smzThemeEditorInspect<T extends SmzThemeEditorInspectorNode>(node: T | null, tokens: readonly SmzCatalogToken[] = SMZ_TOKENS): SmzThemeEditorInspection<T> | null {
  const element = smzThemeEditorFindPart(node);
  if (element == null) return null;
  const catalog = catalogOf(tokens);
  const part = element.getAttribute(PART_ATTRIBUTE) ?? '';
  const segment = camel(part);
  const scopes: string[] = [];
  for (let current: SmzThemeEditorInspectorNode | null = element; current != null && scopes.length < MAX_COMPONENTS; current = current.parentElement) {
    for (const scope of scopesOf(current, catalog)) if (!scopes.includes(scope)) scopes.push(scope);
  }
  if (scopes.length === 0) return null;
  const done = (scope: string, matchedPart: boolean, groups: SmzThemeEditorInspectionGroup[]): SmzThemeEditorInspection<T> => ({
    element,
    part,
    component: scope.split('.')[0],
    scope,
    matchedPart,
    groups,
    count: groups.reduce((total, group) => total + group.tokens.length, 0),
  });
  if (part !== 'root') {
    for (const scope of scopes) {
      const groups = partGroups(scope, segment, catalog);
      if (groups.length > 0) return done(scope, true, groups);
    }
  }

  return done(scopes[0], part === 'root', scopeGroups(scopes[0], catalog));
}

/** Kebab-case name of a token group, as the component is known in the docs and in the gallery (`datePicker` -> `date-picker`). */
export function smzThemeEditorComponentLabel(component: string): string {
  return component.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}
