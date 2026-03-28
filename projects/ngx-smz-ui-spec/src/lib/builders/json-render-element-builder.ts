import { computed, Signal, signal } from '@angular/core';

import type { JsonRenderElementNode } from '../types/json-render-element.types';
import type { JsonRenderRepeatConfig } from '../types/json-render-repeat.types';

/**
 * Fluent builder for canonical flat `elements` graphs; {@link materializeSubtreeInto} emits registry entries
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
    private readonly nodeType: string,
  ) {}

  public setProps(props: Record<string, unknown>): this {
    this.propsSignal.set(props);

    return this;
  }

  public appendChild(child: JsonRenderElementBuilder): this {
    this.childrenSignal.update((list) => [...list, child]);

    return this;
  }

  public setVisible(visible: unknown): this {
    this.visibleSignal.set(visible);

    return this;
  }

  public setRepeat(repeat: JsonRenderRepeatConfig): this {
    this.repeatSignal.set(repeat);

    return this;
  }

  public setWatch(watch: Readonly<Record<string, unknown>>): this {
    this.watchSignal.set(watch);

    return this;
  }

  public setOn(on: Readonly<Record<string, unknown>>): this {
    this.onSignal.set(on);

    return this;
  }

  /**
   * Writes this subtree into the flat `elements` map (post-order so ids are registered).
   */
  public materializeSubtreeInto(elements: Record<string, JsonRenderElementNode>): void {
    const childIds: string[] = [];

    for (const child of this.childrenSignal()) {
      child.materializeSubtreeInto(elements);
      childIds.push(child.elementId);
    }

    elements[this.elementId] = this.materializeFlat(childIds);
  }

  public materializeFlat(childIds: readonly string[]): JsonRenderElementNode {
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

      this.materializeSubtreeInto(elements);

      return elements[this.elementId] as JsonRenderElementNode;
    });
  }
}

export function createJsonRenderElement(id: string, type: string): JsonRenderElementBuilder {
  return new JsonRenderElementBuilder(id, type);
}
