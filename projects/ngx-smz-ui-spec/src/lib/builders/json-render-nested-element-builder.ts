import { computed, Signal, signal } from '@angular/core';

import type { JsonRenderNestedElementNode } from '../types/json-render-nested-element.types';
import type { JsonRenderRepeatConfig } from '../types/json-render-repeat.types';

/**
 * Fluent builder for nested json-render element trees; {@link materialize} / {@link Build} emit plain
 * specification objects interchangeable with JSON (**FR-002**, **FR-011**).
 */
export class JsonRenderNestedElementBuilder {
  private readonly propsSignal = signal<Record<string, unknown>>({});

  private readonly childrenSignal = signal<readonly JsonRenderNestedElementBuilder[]>([]);

  private readonly visibleSignal = signal<unknown | undefined>(undefined);

  private readonly repeatSignal = signal<JsonRenderRepeatConfig | undefined>(undefined);

  private readonly watchSignal = signal<Readonly<Record<string, unknown>> | undefined>(undefined);

  private readonly onSignal = signal<Readonly<Record<string, unknown>> | undefined>(undefined);

  constructor(
    private readonly nodeId: string,
    private readonly nodeType: string,
  ) {}

  public setProps(props: Record<string, unknown>): this {
    this.propsSignal.set(props);

    return this;
  }

  public appendChild(child: JsonRenderNestedElementBuilder): this {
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
   * Immutable snapshot suitable for validation and rendering.
   */
  public materialize(): JsonRenderNestedElementNode {
    const children = this.childrenSignal().map((child) => child.materialize());
    const props = this.propsSignal();
    const visible = this.visibleSignal();
    const repeat = this.repeatSignal();
    const watch = this.watchSignal();
    const on = this.onSignal();

    return {
      id: this.nodeId,
      type: this.nodeType,
      ...(Object.keys(props).length > 0 ? { props } : {}),
      ...(children.length > 0 ? { children } : {}),
      ...(visible !== undefined ? { visible } : {}),
      ...(repeat !== undefined ? { repeat } : {}),
      ...(watch !== undefined ? { watch } : {}),
      ...(on !== undefined ? { on } : {}),
    };
  }

  /**
   * Reactive read of the current materialized element graph (**research.md**).
   */
  public Build(): Signal<JsonRenderNestedElementNode> {
    return computed(() => this.materialize());
  }
}

export function createJsonRenderNestedElement(
  id: string,
  type: string,
): JsonRenderNestedElementBuilder {
  return new JsonRenderNestedElementBuilder(id, type);
}
