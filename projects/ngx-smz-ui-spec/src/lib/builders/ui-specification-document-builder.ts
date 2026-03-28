import { computed, Signal, signal } from '@angular/core';

import type { JsonRenderElementNode } from '../types/json-render-element.types';
import type { JsonRenderSpecificationDocument } from '../types/json-render-document.types';

import type { JsonRenderElementBuilder } from './json-render-element-builder';

/**
 * Composes a versioned **canonical** json-render document (`root` id + flat `elements`) with optional `state`.
 */
export class UiSpecificationDocumentBuilder {
  private readonly versionSignal = signal<string>('0.1.0');

  private readonly rootSignal = signal<JsonRenderElementBuilder | null>(null);

  private readonly stateSignal = signal<Readonly<Record<string, unknown>> | undefined>(undefined);

  public setVersion(version: string): this {
    this.versionSignal.set(version);

    return this;
  }

  public setRoot(root: JsonRenderElementBuilder): this {
    this.rootSignal.set(root);

    return this;
  }

  public setState(state: Readonly<Record<string, unknown>> | undefined): this {
    this.stateSignal.set(state);

    return this;
  }

  /**
   * Reactive document value: `null` until {@link setRoot} is called.
   */
  public Build(): Signal<JsonRenderSpecificationDocument | null> {
    return computed(() => {
      const rootBuilder = this.rootSignal();

      if (rootBuilder === null) {
        return null;
      }

      const elements: Record<string, JsonRenderElementNode> = {};

      rootBuilder.materializeSubtreeInto(elements);

      const state = this.stateSignal();

      return {
        version: this.versionSignal(),
        root: rootBuilder.elementId,
        elements,
        ...(state !== undefined ? { state } : {}),
      };
    });
  }
}

export function createUiSpecificationDocumentBuilder(): UiSpecificationDocumentBuilder {
  return new UiSpecificationDocumentBuilder();
}
