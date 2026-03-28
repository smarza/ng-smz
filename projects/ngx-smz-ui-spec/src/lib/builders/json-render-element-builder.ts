import { computed, Signal, signal } from '@angular/core';

import type { JsonRenderProtocolElementKind } from '../catalog/json-render-protocol-element-kinds';

import type { JsonRenderElementNode } from '../types/json-render-element.types';
import type { JsonRenderRepeatConfig } from '../types/json-render-repeat.types';

/**
 * Fluent builder for canonical flat `elements` graphs; {@link writeInto} emits registry entries
 * with **child ids** as references (**FR-002**, **FR-011**).
 */
export class JsonRenderElementBuilder {
  private readonly propsSignal = signal<Record<string, unknown>>({});

  private readonly childrenSignal = signal<readonly JsonRenderElementBuilder[]>([]);

  private readonly visibleSignal = signal<unknown | undefined>(undefined);

  private readonly repeatSignal = signal<JsonRenderRepeatConfig | undefined>(undefined);

  private readonly watchSignal = signal<Readonly<Record<string, unknown>> | undefined>(undefined);

  private readonly onSignal = signal<Readonly<Record<string, unknown>> | undefined>(undefined);

  constructor(
    public readonly elementId: string,
    private readonly nodeType: JsonRenderProtocolElementKind,
  ) {}

  public withProps(elementProps: Record<string, unknown>): this {
    this.propsSignal.set(elementProps);

    return this;
  }

  public withChild(childBuilder: JsonRenderElementBuilder): this {
    this.childrenSignal.update((list) => [...list, childBuilder]);

    return this;
  }

  /** See {@link JsonRenderElementNode.visible} — aligned with protocol/expression rules in static-typing-scope contract. */
  public withVisible(visible: unknown): this {
    this.visibleSignal.set(visible);

    return this;
  }

  public withRepeat(repeat: JsonRenderRepeatConfig): this {
    this.repeatSignal.set(repeat);

    return this;
  }

  public withWatch(watch: Readonly<Record<string, unknown>>): this {
    this.watchSignal.set(watch);

    return this;
  }

  public withOn(eventHandlers: Readonly<Record<string, unknown>>): this {
    this.onSignal.set(eventHandlers);

    return this;
  }

  /**
   * Writes this subtree into the flat `elements` map (post-order so ids are registered).
   */
  public writeInto(elements: Record<string, JsonRenderElementNode>): void {
    const childIds: string[] = [];

    for (const childBuilder of this.childrenSignal()) {
      childBuilder.writeInto(elements);
      childIds.push(childBuilder.elementId);
    }

    elements[this.elementId] = this.materializeFlat(childIds);
  }

  private materializeFlat(childIds: readonly string[]): JsonRenderElementNode {
    const props = this.propsSignal();
    const visible = this.visibleSignal();
    const repeat = this.repeatSignal();
    const watch = this.watchSignal();
    const on = this.onSignal();

    return {
      type: this.nodeType,
      ...(Object.keys(props).length > 0 ? { props } : {}),
      ...(childIds.length > 0 ? { children: childIds } : {}),
      ...(visible !== undefined ? { visible } : {}),
      ...(repeat !== undefined ? { repeat } : {}),
      ...(watch !== undefined ? { watch } : {}),
      ...(on !== undefined ? { on } : {}),
    };
  }

  /**
   * Reactive read of the current materialized element subtree root (**research.md**).
   */
  public Build(): Signal<JsonRenderElementNode> {
    return computed(() => {
      const elements: Record<string, JsonRenderElementNode> = {};

      this.writeInto(elements);

      return elements[this.elementId];
    });
  }
}

export function createElement(id: string, type: JsonRenderProtocolElementKind): JsonRenderElementBuilder {
  return new JsonRenderElementBuilder(id, type);
}
