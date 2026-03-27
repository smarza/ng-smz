import type { FormGroup } from '@angular/forms';
import type { SmzForm } from '@ngx-smz/core';

import type { JsonRenderTreeNode } from '../types/json-render-spec.types';

/**
 * Shared runtime data for rendering a validated {@link JsonRenderTreeSpec} tree.
 *
 * - `smzFormByFormId` feeds `smz-form-group` for each `Form` node.
 * - `reactiveFormByFormId` mirrors the same fields for programmatic access (e.g. future `action` payloads).
 */
export interface SmzRenderContext {
  readonly smzFormByFormId: ReadonlyMap<string, SmzForm<Record<string, unknown>>>;
  readonly reactiveFormByFormId: ReadonlyMap<string, FormGroup>;
  onButtonNodeActivate(node: JsonRenderTreeNode): void;
  onLinkNodeActivate(node: JsonRenderTreeNode): void;
}

export interface SmzRenderContextFactoryOptions {
  readonly smzFormByFormId: ReadonlyMap<string, SmzForm<Record<string, unknown>>>;
  readonly reactiveFormByFormId: ReadonlyMap<string, FormGroup>;
  readonly onButtonNodeActivate: (node: JsonRenderTreeNode) => void;
  readonly onLinkNodeActivate: (node: JsonRenderTreeNode) => void;
}

/**
 * Creates a {@link SmzRenderContext} used by `SmzJsonNodeHostComponent`.
 */
export function createSmzRenderContext(options: SmzRenderContextFactoryOptions): SmzRenderContext {
  return {
    smzFormByFormId: options.smzFormByFormId,
    reactiveFormByFormId: options.reactiveFormByFormId,
    onButtonNodeActivate: options.onButtonNodeActivate,
    onLinkNodeActivate: options.onLinkNodeActivate,
  };
}
