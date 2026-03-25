import type { JsonRenderRepeatConfig } from './json-render-repeat.types';

/**
 * Nested element tree node (workspace MVP shape and builder output).
 */
export interface JsonRenderNestedElementNode {
  readonly id: string;
  readonly type: string;
  readonly props?: Readonly<Record<string, unknown>>;
  readonly children?: readonly JsonRenderNestedElementNode[];
  readonly visible?: unknown;
  readonly repeat?: JsonRenderRepeatConfig;
  readonly watch?: Readonly<Record<string, unknown>>;
  readonly on?: Readonly<Record<string, unknown>>;
}
