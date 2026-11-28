import { SMZ_THEME_MODES, SmzCatalogToken, SmzThemeMode, SmzTokenLayer, SmzTokenType, smzFindToken, smzTokenReferences } from '@ngx-smz/ui-kit';
import { SmzThemeEditorIssue, SmzThemeEditorIssueCode } from '../theme-editor.models';

const LAYER_ORDER: Record<SmzTokenLayer, number> = { primitive: 0, semantic: 1, component: 2 };
const REFERENCE = /\{[^{}]+\}/g;
const NUMBER = /^-?(?:\d+\.?\d*|\.\d+)$/;
const LENGTH = /^-?(?:\d+\.?\d*|\.\d+)(?:[a-z]+|%)?$/i;
const FUNCTION = /^[a-z-]+\(.*\)$/i;
const KEYWORD = /^[a-z-]+$/i;
const HEX = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const CHANNELS = /^\d+(?:\.\d+)?\s+\d+(?:\.\d+)?\s+\d+(?:\.\d+)?$/;
const TIME = /^(?:\d+\.?\d*|\.\d+)(?:ms|s)$/i;
const WEIGHT_KEYWORDS = ['normal', 'bold', 'bolder', 'lighter'];

/** Builds an issue. Every message is user-facing (pt-BR). */
export function smzThemeEditorIssue(
  code: SmzThemeEditorIssueCode,
  message: string,
  extras: Partial<Pick<SmzThemeEditorIssue, 'severity' | 'path' | 'mode'>> = {},
): SmzThemeEditorIssue {
  return { code, severity: extras.severity ?? 'error', message, ...(extras.path != null ? { path: extras.path } : {}), ...(extras.mode != null ? { mode: extras.mode } : {}) };
}

/** `true` when the list has an issue that refuses the input (warnings only discard single items). */
export function smzThemeEditorHasErrors(issues: readonly SmzThemeEditorIssue[]): boolean {
  return issues.some((issue) => issue.severity === 'error');
}

export function smzIsThemeMode(value: string): value is SmzThemeMode {
  return (SMZ_THEME_MODES as string[]).includes(value);
}

/** Splits a CSS value on top-level whitespace (spaces inside parentheses stay together). */
function topLevelParts(value: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let current = '';
  for (const char of value) {
    if (char === '(') depth += 1;
    if (char === ')') depth -= 1;
    if (depth === 0 && /\s/.test(char)) {
      if (current !== '') parts.push(current);
      current = '';
    }
    else {
      current += char;
    }
  }
  if (current !== '') parts.push(current);

  return parts;
}

const balanced = (value: string): boolean => {
  let depth = 0;
  for (const char of value) {
    if (char === '(') depth += 1;
    if (char === ')') depth -= 1;
    if (depth < 0) return false;
  }

  return depth === 0;
};

/** What a literal (a value without references) must look like, per token type. */
const LITERAL_CHECKS: Record<SmzTokenType, (literal: string) => boolean> = {
  color: (literal) => HEX.test(literal) || CHANNELS.test(literal) || FUNCTION.test(literal) || KEYWORD.test(literal),
  dimension: (literal) => topLevelParts(literal).every((part) => LENGTH.test(part) || FUNCTION.test(part) || KEYWORD.test(part)),
  number: (literal) => NUMBER.test(literal) || FUNCTION.test(literal),
  fontWeight: (literal) => (NUMBER.test(literal) && Number(literal) >= 1 && Number(literal) <= 1000) || WEIGHT_KEYWORDS.includes(literal.toLowerCase()) || FUNCTION.test(literal),
  duration: (literal) => TIME.test(literal) || literal === '0' || FUNCTION.test(literal),
  shadow: (literal) => literal.toLowerCase() === 'none' || /\d/.test(literal) || FUNCTION.test(literal),
  fontFamily: () => true,
  string: () => true,
};

/** A value with references (alone or inside a CSS function) is resolved by the engine: only literals are checked. */
function literalMatchesType(type: SmzTokenType, literal: string, hasReference: boolean): boolean {
  return hasReference || LITERAL_CHECKS[type](literal);
}

const TYPE_LABEL: Record<SmzTokenType, string> = {
  color: 'uma cor',
  dimension: 'uma dimensão',
  fontFamily: 'uma família de fonte',
  fontWeight: 'um peso de fonte',
  number: 'um número',
  shadow: 'uma sombra',
  duration: 'uma duração',
  string: 'um texto',
};

function checkReferences(item: SmzCatalogToken, value: string, mode: SmzThemeMode | undefined): SmzThemeEditorIssue[] {
  const issues: SmzThemeEditorIssue[] = [];
  for (const reference of smzTokenReferences(value)) {
    const target = smzFindToken(reference);
    if (target == null) {
      issues.push(smzThemeEditorIssue('unknown-reference', `"${item.path}" referencia um token que não existe: "{${reference}}".`, { path: item.path, mode }));
    }
    else if (reference === item.path) {
      issues.push(smzThemeEditorIssue('self-reference', `"${item.path}" referencia a si mesmo.`, { path: item.path, mode }));
    }
    else if (LAYER_ORDER[target.layer] > LAYER_ORDER[item.layer]) {
      issues.push(smzThemeEditorIssue('invalid-reference-layer', `"${item.path}" (${item.layer}) não pode referenciar "{${reference}}" (${target.layer}).`, { path: item.path, mode }));
    }
  }

  return issues;
}

/**
 * Validates one value for one token against the catalog: the path exists, the value is text (or a number), fits the
 * token type and only references tokens it may reference. Never throws; an empty list means the value is accepted.
 */
export function smzValidateTokenValue(path: string, value: unknown, mode?: SmzThemeMode): SmzThemeEditorIssue[] {
  const item = smzFindToken(path);
  if (item == null) return [smzThemeEditorIssue('unknown-token', `Token desconhecido: "${path}".`, { path, mode, severity: 'warning' })];
  if (typeof value !== 'string' && typeof value !== 'number') {
    return [smzThemeEditorIssue('invalid-value-type', `"${path}" precisa de um texto; recebeu ${value === null ? 'null' : Array.isArray(value) ? 'uma lista' : typeof value}.`, { path, mode })];
  }
  const text = String(value).trim();
  if (text === '' || /[;{}]/.test(text.replace(REFERENCE, '')) || !balanced(text)) {
    return [smzThemeEditorIssue('invalid-value', `"${text}" não é um valor válido para "${path}".`, { path, mode })];
  }
  const references = checkReferences(item, text, mode);
  if (references.length > 0) return references;
  const hasReference = smzTokenReferences(text).length > 0;
  if (!literalMatchesType(item.$type, text, hasReference)) {
    return [smzThemeEditorIssue('invalid-value', `"${text}" não é ${TYPE_LABEL[item.$type]}, que é o tipo de "${path}".`, { path, mode })];
  }

  return [];
}
