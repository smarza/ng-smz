import { computed, Signal, signal } from '@angular/core';

import type { JsonRenderProtocolElementKind } from '../catalog/json-render-protocol-element-kinds';

import type { JsonRenderElementNode } from '../types/json-render-element.types';
import type { JsonRenderRepeatConfig } from '../types/json-render-repeat.types';
import type { JsonRenderSpecificationDocument } from '../types/json-render-document.types';

import { createElement, JsonRenderElementBuilder } from './json-render-element-builder';

/**
 * Lexical scope for {@link UiSpecificationDocumentBuilder.root} and nested {@link UiSpecificationElementScope.child}
 * callbacks.
 */
export class UiSpecificationElementScope {
  constructor(private readonly elementBuilder: JsonRenderElementBuilder) {}

  public withProps(elementProps: Record<string, unknown>): this {
    this.elementBuilder.withProps(elementProps);

    return this;
  }

  public withVisible(visible: unknown): this {
    this.elementBuilder.withVisible(visible);

    return this;
  }

  public withRepeat(repeat: JsonRenderRepeatConfig): this {
    this.elementBuilder.withRepeat(repeat);

    return this;
  }

  public withWatch(watch: Readonly<Record<string, unknown>>): this {
    this.elementBuilder.withWatch(watch);

    return this;
  }

  public withOn(eventHandlers: Readonly<Record<string, unknown>>): this {
    this.elementBuilder.withOn(eventHandlers);

    return this;
  }

  public withChild(childBuilder: JsonRenderElementBuilder): this {
    this.elementBuilder.withChild(childBuilder);

    return this;
  }

  /**
   * Creates and appends a child element in source order; invokes {@link configure} when provided.
   */
  public child(
    elementId: string,
    kind: JsonRenderProtocolElementKind,
    configure?: (scope: UiSpecificationElementScope) => void,
  ): void {
    const childBuilder = createElement(elementId, kind);

    this.elementBuilder.withChild(childBuilder);

    if (configure !== undefined) {
      configure(new UiSpecificationElementScope(childBuilder));
    }
  }
}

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

  /**
   * Sets the document root from a pre-built subtree. Last call to {@link setRoot} or {@link root} wins.
   */
  public setRoot(root: JsonRenderElementBuilder): this {
    this.rootSignal.set(root);

    return this;
  }

  public setState(state: Readonly<Record<string, unknown>> | undefined): this {
    this.stateSignal.set(state);

    return this;
  }

  /**
   * Defines the document root and configures it (and nested nodes) via a lexical {@link UiSpecificationElementScope}.
   * Last call to {@link setRoot} or {@link root} wins.
   */
  public root(
    elementId: string,
    kind: JsonRenderProtocolElementKind,
    configure: (scope: UiSpecificationElementScope) => void,
  ): this {
    const rootBuilder = createElement(elementId, kind);

    this.rootSignal.set(rootBuilder);

    configure(new UiSpecificationElementScope(rootBuilder));

    return this;
  }

  private materializeDocument(): JsonRenderSpecificationDocument | null {
    const rootBuilder = this.rootSignal();

    if (rootBuilder === null) {
      return null;
    }

    const elements: Record<string, JsonRenderElementNode> = {};

    rootBuilder.writeInto(elements);

    const state = this.stateSignal();

    return {
      version: this.versionSignal(),
      root: rootBuilder.elementId,
      elements,
      ...(state !== undefined ? { state } : {}),
    };
  }

  private readonly materializedDocumentSignal = computed(() => this.materializeDocument());

  /**
   * Synchronous materialization of the current document; `null` when no root is set.
   */
  public build(): JsonRenderSpecificationDocument | null {
    return this.materializedDocumentSignal();
  }

  /**
   * Reactive document value: `null` until a root is defined via {@link setRoot} or {@link root}.
   */
  public buildSignal(): Signal<JsonRenderSpecificationDocument | null> {
    return this.materializedDocumentSignal;
  }

  /**
   * Reactive document value: `null` until a root is defined via {@link setRoot} or {@link root}.
   *
   * @deprecated Use {@link buildSignal} or synchronous {@link build} instead.
   */
  public Build(): Signal<JsonRenderSpecificationDocument | null> {
    return this.buildSignal();
  }
}

export function createUiSpecificationDocumentBuilder(): UiSpecificationDocumentBuilder {
  return new UiSpecificationDocumentBuilder();
}
