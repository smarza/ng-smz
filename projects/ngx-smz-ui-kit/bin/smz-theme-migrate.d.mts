// Tipos de bin/smz-theme-migrate.mjs, para os testes do kit (src/lib/theme/dev-report/smz-theme-cli.spec.ts).

/** O motor em JS puro (`tokens/theme-engine.cjs`). */
export interface SmzThemeEngine {
  defineSmzTheme(definition: object): unknown;
  [member: string]: unknown;
}

export interface SmzMigrationSelector {
  selector: string;
  match: string[];
  property: string;
  tokens: string[];
  note: string;
}

/** `tokens/migration-map.json`. */
export interface SmzMigrationMap {
  variables: Record<string, { token: string; kind: 'alias' | 'fixed' | 'channels'; note?: string }>;
  selectors: SmzMigrationSelector[];
  utilityColors: Record<string, string>;
  utilities: Record<string, string>;
}

export interface SmzCssDeclaration {
  property: string;
  value: string;
  important: boolean;
}

export interface SmzCssRule {
  selector: string;
  media: string;
  declarations: SmzCssDeclaration[];
}

export type SmzThemePlain = { [key: string]: string | number | boolean | SmzThemePlain };

export type SmzThemeNode =
  | { type: 'object'; entries: { key: string; value: SmzThemeNode }[] }
  | { type: 'literal'; value: string | number | boolean }
  | { type: 'ident'; name: string; value: string | number }
  | { type: 'raw'; code: string };

export interface SmzMigrateReport {
  converted: { light: number; dark: number };
  legacy: { name: string; token: string }[];
  /** Variáveis legadas descartadas porque uma `--smz-*` do mesmo token e modo vale no lugar delas (`winner`). */
  ignoredLegacy: { name: string; token: string; mode: 'light' | 'dark'; winner: string }[];
  unknown: { name: string; value: string; selector: string; reason: string }[];
  ignoredBlocks: { selector: string; variables: string[] }[];
  ignoredDeclarations: number;
  notes: string[];
}

export interface SmzOverridesResult {
  rules: number;
  unmatchedRules: number;
  suggestions: { selector: string; media: string; property: string; value: string; tokens: string[]; values: Record<string, string> | null; note: string }[];
  variables: { name: string; reads: number; definitions: number; token: string; kind: string; css: string | null; note: string | null }[];
  unmappedVariables: { name: string; reads: number }[];
  utilities: { name: string; replacement: string; uses: number }[];
  theme: SmzThemePlain;
}

export interface SmzThemePatch {
  name?: string;
  overrides: Record<string, string | { light?: string; dark?: string }>;
}

export function parseCssRules(source: string): SmzCssRule[];
export function splitTopLevel(text: string, separator: string): string[];
export function canonicalProperty(property: string): string;
export function matchSelectorEntries(entries: SmzMigrationSelector[], selector: string, property: string): SmzMigrationSelector[];
export function renderNode(node: SmzThemeNode, indent?: string): string;
export function renderPlain(value: SmzThemePlain, indent?: string): string;
export function migrateThemeCss(
  css: string,
  options: { engine: SmzThemeEngine; map: SmzMigrationMap; name?: string; exportName?: string; origin?: string },
): { definition: SmzThemePlain; source: string; report: SmzMigrateReport };
export function scanOverrides(source: string, options: { engine: SmzThemeEngine; map: SmzMigrationMap }): SmzOverridesResult;
export function formatOverridesReport(result: SmzOverridesResult, file: string): string;
export function parseThemeSource(source: string): { tree: SmzThemeNode; start: number; end: number; indent: string };
export function applyThemePatch(source: string, patch: unknown, options: { engine: SmzThemeEngine }): { source: string; applied: string[] };
export class SmzThemeRefusal extends Error {}
