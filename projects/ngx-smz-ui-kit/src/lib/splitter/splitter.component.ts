/* eslint-disable max-len -- classes Tailwind nos templates */
import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, TemplateRef, computed, contentChildren, input, output, signal, viewChild } from '@angular/core';

/** Painel de um `ui-splitter`. O conteudo e projetado dentro da area do painel. */
@Component({
  selector: 'ui-splitter-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-template><ng-content /></ng-template>',
})
export class SmzSplitterPanelComponent {
  public readonly content = viewChild.required<TemplateRef<unknown>>(TemplateRef);
  /** Tamanho inicial em % (sobrescreve `panelSizes` do splitter). */
  public readonly size = input<number | null>(null);
  public readonly minSize = input<number | null>(null);
}

/**
 * Divisor redimensionavel. Substitui o `p-splitter` / `p-splitterPanel` do PrimeNG.
 *
 * <ui-splitter layout="horizontal" [panelSizes]="[30, 70]" [minSizes]="[10, 20]">
 *   <ui-splitter-panel>A</ui-splitter-panel><ui-splitter-panel>B</ui-splitter-panel>
 * </ui-splitter>
 */
@Component({
  selector: 'ui-splitter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  host: { class: 'block h-full w-full overflow-hidden rounded-control border border-ui-line bg-ui-surface-1 font-ui text-ui-md text-ui-fg' },
  template: `
    <div #root class="flex h-full w-full" [class.flex-col]="layout() === 'vertical'">
      @for (panel of panels(); track $index; let i = $index) {
        <div class="min-h-0 min-w-0 overflow-auto" [style.flex]="'0 0 ' + sizes()[i] + '%'" [style.width]="layout() === 'horizontal' ? sizes()[i] + '%' : null" [style.height]="layout() === 'vertical' ? sizes()[i] + '%' : null">
          <ng-container [ngTemplateOutlet]="panel.content()" />
        </div>
        @if (i < panels().length - 1) {
          <div
            role="separator"
            tabindex="0"
            class="shrink-0 bg-ui-line transition-colors duration-ui hover:bg-ui-primary focus-visible:bg-ui-primary focus-visible:outline-none"
            [class]="layout() === 'horizontal' ? 'w-1 cursor-col-resize' : 'h-1 cursor-row-resize'"
            [attr.aria-orientation]="layout() === 'horizontal' ? 'vertical' : 'horizontal'"
            (pointerdown)="startDrag($event, i)"
            (keydown)="onKey($event, i)"
          ></div>
        }
      }
    </div>
  `,
})
export class SmzSplitterComponent {
  public readonly layout = input<'horizontal' | 'vertical'>('horizontal');
  public readonly panelSizes = input<number[] | null | undefined>(null);
  public readonly minSizes = input<number[] | null | undefined>(null);
  public readonly resizeEnd = output<{ sizes: number[] }>();

  protected readonly panels = contentChildren(SmzSplitterPanelComponent);
  private readonly root = viewChild.required<ElementRef<HTMLElement>>('root');
  private readonly overrides = signal<number[] | null>(null);

  protected readonly sizes = computed<number[]>(() => {
    const override = this.overrides();
    if (override && override.length === this.panels().length) return override;
    const panels = this.panels();
    const base = this.panelSizes() ?? [];
    const explicit = panels.map((panel, i) => panel.size() ?? base[i] ?? null);
    const known = explicit.reduce<number>((sum, size) => sum + (size ?? 0), 0);
    const free = explicit.filter((size) => size === null).length;
    const share = free > 0 ? Math.max(0, 100 - known) / free : 0;
    return explicit.map((size) => size ?? share);
  });

  private min(index: number): number {
    return this.panels()[index]?.minSize() ?? this.minSizes()?.[index] ?? 0;
  }

  protected startDrag(event: PointerEvent, index: number): void {
    event.preventDefault();
    const rect = this.root().nativeElement.getBoundingClientRect();
    const total = this.layout() === 'horizontal' ? rect.width : rect.height;
    const start = this.layout() === 'horizontal' ? event.clientX : event.clientY;
    const initial = [...this.sizes()];

    const move = (e: PointerEvent): void => {
      const delta = (((this.layout() === 'horizontal' ? e.clientX : e.clientY) - start) / total) * 100;
      this.resize(initial, index, delta);
    };
    const up = (): void => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
      this.resizeEnd.emit({ sizes: this.sizes() });
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
  }

  protected onKey(event: KeyboardEvent, index: number): void {
    const keys = this.layout() === 'horizontal' ? { dec: 'ArrowLeft', inc: 'ArrowRight' } : { dec: 'ArrowUp', inc: 'ArrowDown' };
    if (event.key !== keys.dec && event.key !== keys.inc) return;
    event.preventDefault();
    this.resize([...this.sizes()], index, event.key === keys.inc ? 2 : -2);
    this.resizeEnd.emit({ sizes: this.sizes() });
  }

  private resize(initial: number[], index: number, delta: number): void {
    const pair = initial[index] + initial[index + 1];
    const next = Math.min(Math.max(initial[index] + delta, this.min(index)), pair - this.min(index + 1));
    const sizes = [...initial];
    sizes[index] = next;
    sizes[index + 1] = pair - next;
    this.overrides.set(sizes);
  }
}
