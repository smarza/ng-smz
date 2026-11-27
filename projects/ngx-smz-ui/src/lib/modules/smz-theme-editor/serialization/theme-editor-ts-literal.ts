/**
 * Minimal reader and writer of the object literal inside `defineSmzTheme({ … })`. Nothing is evaluated: the text is
 * parsed into a small tree of objects, literals and identifiers. It covers what a theme file holds (text, numbers,
 * booleans, nested objects, references to constants) and refuses the rest (spread, calls, arrays, templates with `${}`).
 */

export interface SmzTsObjectNode {
  kind: 'object';
  entries: { key: string; value: SmzTsNode }[];
}

export interface SmzTsLiteralNode {
  kind: 'literal';
  value: string | number | boolean | null;
}

/** An identifier or member expression (`smzAthenaPreset`, `tokens.brand`), kept as written. */
export interface SmzTsRawNode {
  kind: 'raw';
  text: string;
}

export type SmzTsNode = SmzTsObjectNode | SmzTsLiteralNode | SmzTsRawNode;

export interface SmzTsParseError {
  error: string;
  index: number;
}

export type SmzTsPlain = string | number | boolean | null | { [key: string]: SmzTsPlain };

const IDENTIFIER_START = /[A-Za-z_$]/;
const IDENTIFIER_PART = /[\w$]/;
const BARE_KEY = /^(?:[A-Za-z_$][\w$]*|0|[1-9]\d*)$/;

class Reader {
  public index: number;

  constructor(private readonly source: string, start: number) {
    this.index = start;
  }

  public peek(): string {
    return this.source[this.index] ?? '';
  }

  /** Skips whitespace and comments. */
  public skip(): void {
    for (;;) {
      const char = this.peek();
      if (char !== '' && /\s/.test(char)) this.index += 1;
      else if (this.source.startsWith('//', this.index)) {
        const end = this.source.indexOf('\n', this.index);
        this.index = end < 0 ? this.source.length : end;
      }
      else if (this.source.startsWith('/*', this.index)) {
        const end = this.source.indexOf('*/', this.index + 2);
        this.index = end < 0 ? this.source.length : end + 2;
      }
      else return;
    }
  }

  public fail(error: string): SmzTsParseError {
    return { error, index: this.index };
  }

  public readString(): string | SmzTsParseError {
    const closing = this.peek();
    let out = '';
    this.index += 1;
    for (;;) {
      const char = this.peek();
      if (char === '') return this.fail('texto sem aspas de fechamento');
      if (char === closing) {
        this.index += 1;

        return out;
      }
      if (closing === '`' && this.source.startsWith('${', this.index)) return this.fail('template com ${…} não é aceito');
      if (char === '\\') {
        const next = this.source[this.index + 1] ?? '';
        out += next === 'n' ? '\n' : next === 't' ? '\t' : next;
        this.index += 2;
      }
      else {
        out += char;
        this.index += 1;
      }
    }
  }

  public readWord(): string {
    const start = this.index;
    while (this.peek() !== '' && (IDENTIFIER_PART.test(this.peek()) || this.peek() === '.')) this.index += 1;

    return this.source.slice(start, this.index);
  }

  public readNumber(): number | SmzTsParseError {
    const match = /^-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i.exec(this.source.slice(this.index));
    if (match == null) return this.fail('número inválido');
    this.index += match[0].length;

    return Number(match[0]);
  }

  public readValue(): SmzTsNode | SmzTsParseError {
    this.skip();
    const char = this.peek();
    if (char === '{') return this.readObject();
    if (char === '\'' || char === '"' || char === '`') {
      const text = this.readString();

      return typeof text === 'string' ? { kind: 'literal', value: text } : text;
    }
    if (/[-.\d]/.test(char) && !this.source.startsWith('...', this.index)) {
      const value = this.readNumber();

      return typeof value === 'number' ? { kind: 'literal', value } : value;
    }
    if (IDENTIFIER_START.test(char)) {
      const word = this.readWord();
      this.skip();
      if (this.peek() === '(' || this.peek() === '[') return this.fail(`"${word}" seguido de chamada ou índice não é aceito`);
      if (word === 'true' || word === 'false') return { kind: 'literal', value: word === 'true' };
      if (word === 'null') return { kind: 'literal', value: null };

      return { kind: 'raw', text: word };
    }

    return this.fail(char === '[' ? 'listas não são aceitas' : char === '.' ? 'spread (...) não é aceito' : `valor inesperado: "${char}"`);
  }

  public readObject(): SmzTsObjectNode | SmzTsParseError {
    const node: SmzTsObjectNode = { kind: 'object', entries: [] };
    this.index += 1;
    for (;;) {
      this.skip();
      const char = this.peek();
      if (char === '}') {
        this.index += 1;

        return node;
      }
      if (char === '') return this.fail('objeto sem "}" de fechamento');
      let key: string;
      if (char === '\'' || char === '"') {
        const text = this.readString();
        if (typeof text !== 'string') return text;
        key = text;
      }
      else if (IDENTIFIER_START.test(char) || /\d/.test(char)) {
        key = this.readWord();
      }
      else {
        return this.fail(this.source.startsWith('...', this.index) ? 'spread (...) não é aceito' : `chave inesperada: "${char}"`);
      }
      this.skip();
      if (this.peek() !== ':') return this.fail(`falta ":" depois de "${key}" (propriedade abreviada e método não são aceitos)`);
      this.index += 1;
      const value = this.readValue();
      if ('error' in value) return value;
      node.entries.push({ key, value });
      this.skip();
      if (this.peek() === ',') this.index += 1;
      else if (this.peek() !== '}') return this.fail('falta "," entre as propriedades');
    }
  }
}

/** Parses the object literal that starts at `start` (the index of its `{`). */
export function smzParseTsObject(source: string, start: number = 0): { node: SmzTsObjectNode; end: number } | SmzTsParseError {
  const reader = new Reader(source, start);
  reader.skip();
  if (reader.peek() !== '{') return reader.fail('esperado um objeto ({ … })');
  const node = reader.readObject();

  return 'error' in node ? node : { node, end: reader.index };
}

/** Indexes of the `{` of every `defineSmzTheme({` call in a source text, ignoring comments and strings. */
export function smzFindThemeCalls(source: string): number[] {
  const calls: number[] = [];
  const name = 'defineSmzTheme';
  let index = 0;
  while (index < source.length) {
    const char = source[index];
    if (source.startsWith('//', index)) {
      const end = source.indexOf('\n', index);
      index = end < 0 ? source.length : end;
    }
    else if (source.startsWith('/*', index)) {
      const end = source.indexOf('*/', index + 2);
      index = end < 0 ? source.length : end + 2;
    }
    else if (char === '\'' || char === '"' || char === '`') {
      index += 1;
      while (index < source.length && source[index] !== char) index += source[index] === '\\' ? 2 : 1;
      index += 1;
    }
    else if (source.startsWith(name, index) && !IDENTIFIER_PART.test(source[index - 1] ?? '') && !IDENTIFIER_PART.test(source[index + name.length] ?? '')) {
      const open = /^\s*\(\s*\{/.exec(source.slice(index + name.length));
      if (open != null) calls.push(index + name.length + open[0].length - 1);
      index += name.length;
    }
    else {
      index += 1;
    }
  }

  return calls;
}

const quote = (text: string): string => `'${text.replace(/\\/g, '\\\\').replace(/'/g, '\\\'').replace(/\n/g, '\\n')}'`;

/** Writes a node as TypeScript: two-space indentation, single quotes, trailing commas. */
export function smzRenderTsNode(node: SmzTsNode, indent: string = ''): string {
  if (node.kind === 'raw') return node.text;
  if (node.kind === 'literal') return typeof node.value === 'string' ? quote(node.value) : String(node.value);
  if (node.entries.length === 0) return '{}';
  const inner = `${indent}  `;
  const lines = node.entries.map(({ key, value }) => `${inner}${BARE_KEY.test(key) ? key : quote(key)}: ${smzRenderTsNode(value, inner)},`);

  return `{\n${lines.join('\n')}\n${indent}}`;
}

export function smzTsFromPlain(value: SmzTsPlain): SmzTsNode {
  if (value != null && typeof value === 'object') {
    return { kind: 'object', entries: Object.entries(value).map(([key, child]) => ({ key, value: smzTsFromPlain(child) })) };
  }

  return { kind: 'literal', value: value as string | number | boolean | null };
}

/** Plain object of a node. Identifiers have no value here: they are reported to `onRaw` and left out. */
export function smzTsToPlain(node: SmzTsNode, onRaw: (path: string[], text: string) => void, path: string[] = []): SmzTsPlain | undefined {
  if (node.kind === 'literal') return node.value;
  if (node.kind === 'raw') {
    onRaw(path, node.text);

    return undefined;
  }
  const out: { [key: string]: SmzTsPlain } = {};
  for (const { key, value } of node.entries) {
    const child = smzTsToPlain(value, onRaw, [...path, key]);
    if (child !== undefined) out[key] = child;
  }

  return out;
}

const childOf = (node: SmzTsObjectNode, key: string): SmzTsNode | undefined => node.entries.find((entry) => entry.key === key)?.value;

/**
 * Sets a value under a path, creating the objects on the way. Returns the path of the identifier that blocks it
 * (`components: demosComponents` cannot receive `components.button.radius`), or `null` when the value was set.
 */
export function smzTsSetPath(root: SmzTsObjectNode, segments: string[], value: SmzTsNode): string[] | null {
  let node = root;
  for (let index = 0; index < segments.length - 1; index += 1) {
    const next = childOf(node, segments[index]);
    if (next?.kind === 'raw') return segments.slice(0, index + 1);
    if (next?.kind === 'object') {
      node = next;
      continue;
    }
    const created: SmzTsObjectNode = { kind: 'object', entries: [] };
    const slot = node.entries.find((entry) => entry.key === segments[index]);
    if (slot != null) slot.value = created;
    else node.entries.push({ key: segments[index], value: created });
    node = created;
  }
  const last = segments[segments.length - 1];
  const existing = node.entries.find((entry) => entry.key === last);
  if (existing != null) existing.value = value;
  else node.entries.push({ key: last, value });

  return null;
}

/** Removes a path and the objects left empty by it. */
export function smzTsDeletePath(root: SmzTsObjectNode, segments: string[]): void {
  const trail: SmzTsObjectNode[] = [root];
  for (const segment of segments.slice(0, -1)) {
    const next = childOf(trail[trail.length - 1], segment);
    if (next?.kind !== 'object') return;
    trail.push(next);
  }
  for (let index = segments.length - 1; index >= 0; index -= 1) {
    const node = trail[index];
    const target = childOf(node, segments[index]);
    if (index < segments.length - 1 && !(target?.kind === 'object' && target.entries.length === 0)) return;
    node.entries = node.entries.filter((entry) => entry.key !== segments[index]);
  }
}
