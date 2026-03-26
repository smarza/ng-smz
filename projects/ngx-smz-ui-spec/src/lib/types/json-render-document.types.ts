import type { JsonRenderElementNode } from './json-render-element.types';

/**
 * Canonical json-render protocol document: **version**, string **root** (element id), flat **elements** registry,
 * optional **state** (see `json-render-documentation.md`).
 */
export interface JsonRenderSpecificationDocument {
  readonly version: string;
  readonly root: string;
  readonly elements: Readonly<Record<string, JsonRenderElementNode>>;
  readonly state?: Readonly<Record<string, unknown>>;
}
