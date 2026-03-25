import { computed, Signal, signal } from '@angular/core';

import type { JsonRenderNestedSpecificationDocument } from '../types/json-render-document.types';

import type { JsonRenderNestedElementBuilder } from './json-render-nested-element-builder';

/**
 * Composes a versioned nested specification document with optional initial `state`.
 */
export class UiSpecificationDocumentBuilder {
  private readonly versionSignal = signal<string>('0.1.0');

  private readonly rootSignal = signal<JsonRenderNestedElementBuilder | null>(null);

  private readonly stateSignal = signal<Readonly<Record<string, unknown>> | undefined>(undefined);

  public setVersion(version: string): this {
    this.versionSignal.set(version);

    return this;
  }

  public setRoot(root: JsonRenderNestedElementBuilder): this {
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
  public Build(): Signal<JsonRenderNestedSpecificationDocument | null> {
    return computed(() => {
      const rootBuilder = this.rootSignal();

      if (rootBuilder === null) {
        return null;
      }

      const state = this.stateSignal();

      return {
        version: this.versionSignal(),
        root: rootBuilder.materialize(),
        ...(state !== undefined ? { state } : {}),
      };
    });
  }
}

export function createUiSpecificationDocumentBuilder(): UiSpecificationDocumentBuilder {
  return new UiSpecificationDocumentBuilder();
}
