import type { JsonRenderNestedElementNode } from './json-render-nested-element.types';

/**
 * Canonical nested document shape: version + root element (+ optional initial state).
 */
export interface JsonRenderNestedSpecificationDocument {
  readonly version: string;
  readonly root: JsonRenderNestedElementNode;
  readonly state?: Readonly<Record<string, unknown>>;
}
