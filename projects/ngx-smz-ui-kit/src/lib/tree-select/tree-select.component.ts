/* eslint-disable max-len -- classes Tailwind nos templates */
/* eslint-disable @typescript-eslint/no-unsafe-return, @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/explicit-module-boundary-types */
import { Overlay } from '@angular/cdk/overlay';
import { NgClass } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  TemplateRef,
  ViewContainerRef,
  booleanAttribute,
  computed,
  contentChildren,
  forwardRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { SmzAnchoredPanel } from '../core/anchored-panel';
import { SmzTemplateDirective } from '../core/template.directive';
import { SmzValueAccessor } from '../core/value-accessor';
import { SmzUiTreeComponent } from '../tree/tree.component';
import { SmzUiTreeNode } from '../types/tree-node';

/**
 * Selecao de no de arvore em lista suspensa. Substitui o `p-treeselect` do PrimeNG.
 * O valor e o proprio no (modo `single`) ou a lista de nos (`multiple` e `checkbox`).
 * Aceita os mesmos templates por tipo de no do `ui-tree`.
 */
@Component({
  selector: 'ui-tree-select',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass, SmzUiTreeComponent],
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SmzTreeSelectComponent), multi: true }],
  host: { class: 'block min-w-0' },
  template: `
    <button
      #trigger
      type="button"
      role="combobox"
      aria-haspopup="tree"
      class="flex h-control w-full cursor-pointer items-center gap-2 rounded-control border border-ui-line-strong bg-ui-surface-1 px-input-x text-left font-ui text-ui-md text-ui-fg transition-colors duration-ui focus:outline-none focus:border-ui-focus focus:ring-1 focus:ring-ui-focus disabled:cursor-not-allowed disabled:opacity-50"
      [ngClass]="[containerStyleClass() ?? '', styleClass() ?? '']"
      [attr.aria-expanded]="open()"
      [disabled]="isDisabled()"
      (click)="toggle()"
      (keydown.escape)="close()"
      (blur)="onBlur()"
    >
      <span class="min-w-0 flex-1 truncate" [class.text-ui-fg-subtle]="selectedNodes().length === 0">{{ label() }}</span>
      @if (showClear() && selectedNodes().length > 0 && !isDisabled()) {
        <span role="button" tabindex="-1" aria-label="Limpar" class="inline-flex h-5 w-5 items-center justify-center rounded-full text-ui-fg-muted hover:bg-ui-surface-3" (click)="clear($event)">
          <svg viewBox="0 0 16 16" class="h-3 w-3" fill="none" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" /></svg>
        </span>
      }
      <svg viewBox="0 0 16 16" class="h-4 w-4 shrink-0 text-ui-fg-muted" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" /></svg>
    </button>

    <ng-template #panel>
      <div class="max-h-80 min-w-full overflow-auto rounded-overlay border border-ui-line bg-ui-surface-2 p-1 font-ui text-ui-md text-ui-fg shadow-overlay">
        @if (filter()) {
          <div class="p-1">
            <input type="text" class="h-control-sm w-full rounded-control border border-ui-line-strong bg-ui-surface-1 px-input-x-sm text-ui-sm focus:outline-none focus:border-ui-focus focus:ring-1 focus:ring-ui-focus" [placeholder]="filterPlaceholder() ?? ''" (input)="tree._filter($any($event.target).value)" />
          </div>
        }
        <ui-tree
          #tree
          [value]="options()"
          [selectionMode]="selectionMode()"
          [selection]="current()"
          (selectionChange)="onSelection($event)"
          [emptyMessage]="emptyMessage()"
          [templateOverride]="templates()"
          [scrollHeight]="scrollHeight()"
          class="[&>div]:border-0 [&>div]:p-0"
        />
      </div>
    </ng-template>
  `,
})
export class SmzTreeSelectComponent extends SmzValueAccessor<any> implements OnDestroy {
  public readonly options = input<SmzUiTreeNode[] | null | undefined>([]);
  public readonly selectionMode = input<'single' | 'multiple' | 'checkbox' | string>('single');
  public readonly placeholder = input<string | null | undefined>('');
  public readonly filter = input(false, { transform: booleanAttribute });
  public readonly filterPlaceholder = input<string | null | undefined>('');
  public readonly emptyMessage = input<string | null | undefined>('');
  public readonly showClear = input(false, { transform: booleanAttribute });
  public readonly scrollHeight = input<string | null | undefined>(null);
  public readonly styleClass = input<string | null | undefined>('');
  public readonly containerStyleClass = input<string | null | undefined>('');
  /** Aceitos por compatibilidade com o `p-treeselect`; sem efeito. */
  public readonly appendTo = input<unknown>(undefined);
  public readonly display = input<string | null | undefined>('comma');
  public readonly filterInputAutoFocus = input(false, { transform: booleanAttribute });

  protected readonly templates = contentChildren(SmzTemplateDirective);
  protected readonly open = signal(false);

  protected readonly selectedNodes = computed<SmzUiTreeNode[]>(() => {
    const value = this.current();
    return Array.isArray(value) ? value : value ? [value] : [];
  });
  protected readonly label = computed(() => {
    const nodes = this.selectedNodes();
    return nodes.length === 0 ? (this.placeholder() ?? '') : nodes.map((node) => node.label ?? '').join(', ');
  });

  private readonly overlay = inject(Overlay);
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly panel = viewChild.required<TemplateRef<unknown>>('panel');
  private readonly anchored = new SmzAnchoredPanel(this.overlay, this.viewContainer);

  public ngOnDestroy(): void {
    this.anchored.close();
  }

  protected toggle(): void {
    if (this.open()) this.close();
    else this.openPanel();
  }

  protected onBlur(): void {
    if (!this.open()) this.touch();
  }

  protected onSelection(selection: any): void {
    this.commit(selection);
    if (this.selectionMode() === 'single') this.close();
  }

  protected clear(event: Event): void {
    event.stopPropagation();
    this.commit(this.selectionMode() === 'single' ? null : []);
  }

  private openPanel(): void {
    if (this.isDisabled() || this.open()) return;
    this.anchored.open(this.trigger().nativeElement, this.panel(), { matchWidth: true, onDismiss: () => { this.open.set(false); this.touch(); } });
    this.open.set(true);
  }

  protected close(): void {
    if (!this.open()) return;
    this.anchored.close();
    this.open.set(false);
    this.touch();
  }
}
