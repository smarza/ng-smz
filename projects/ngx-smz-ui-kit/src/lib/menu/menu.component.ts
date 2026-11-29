/* eslint-disable max-len -- classes Tailwind nos templates */
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { NgClass, NgStyle, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  TemplateRef,
  ViewContainerRef,
  booleanAttribute,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { filter, merge } from 'rxjs';
import { SmzZIndex } from '../core/zindex';
import { smzInheritThemeScope } from '../theme/theme-scope';
import { SmzTooltipDirective } from '../tooltip/tooltip.directive';
import { SmzUiMenuItem } from '../types/menu-item';

type MenuAnchor = Element | { x: number; y: number; width: number; height: number };

/** O afastamento do gatilho vem da margem vertical do painel (token `menu.popup.offset`), nao de `offsetY`. */
const POSITIONS = [
  { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top' },
  { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom' },
  { originX: 'end', originY: 'bottom', overlayX: 'end', overlayY: 'top' },
  { originX: 'end', originY: 'top', overlayX: 'end', overlayY: 'bottom' },
] as const;

/**
 * Menu de itens, inline ou em popup ancorado. Substitui o `p-menu` do PrimeNG.
 *
 * <button smzButton (click)="menu.toggle($event)"></button>
 * <ui-menu #menu [model]="itens" [popup]="true" />
 */
@Component({
  selector: 'ui-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass, NgStyle, NgTemplateOutlet, RouterLink, SmzTooltipDirective],
  template: `
    <ng-template #row let-item>
      @if (item.routerLink) {
        <a
          role="menuitem"
          data-smz-part="item"
          class="flex w-full cursor-pointer items-center gap-ui-menu-item rounded-ui-menu-item px-ui-menu-item-x py-ui-menu-item-y text-left text-ui-menu-item-size text-ui-menu-item no-underline transition-colors duration-ui-menu-item hover:bg-ui-menu-item-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-menu-item-focus disabled:cursor-not-allowed disabled:opacity-ui-menu-item-disabled"
          [routerLink]="item.routerLink"
          [queryParams]="item.queryParams"
          [fragment]="item.fragment"
          [smzTooltip]="item.tooltip"
          [ngClass]="item.styleClass"
          (click)="activate(item, $event)"
        >
          <ng-container [ngTemplateOutlet]="content" [ngTemplateOutletContext]="{ $implicit: item }" />
        </a>
      }
      @else if (item.url) {
        <a
          role="menuitem"
          data-smz-part="item"
          class="flex w-full cursor-pointer items-center gap-ui-menu-item rounded-ui-menu-item px-ui-menu-item-x py-ui-menu-item-y text-left text-ui-menu-item-size text-ui-menu-item no-underline transition-colors duration-ui-menu-item hover:bg-ui-menu-item-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-menu-item-focus disabled:cursor-not-allowed disabled:opacity-ui-menu-item-disabled"
          [href]="item.url"
          [attr.target]="item.target"
          [smzTooltip]="item.tooltip"
          [ngClass]="item.styleClass"
          (click)="activate(item, $event)"
        >
          <ng-container [ngTemplateOutlet]="content" [ngTemplateOutletContext]="{ $implicit: item }" />
        </a>
      }
      @else {
        <button
          type="button"
          role="menuitem"
          data-smz-part="item"
          class="flex w-full cursor-pointer items-center gap-ui-menu-item rounded-ui-menu-item px-ui-menu-item-x py-ui-menu-item-y text-left text-ui-menu-item-size text-ui-menu-item no-underline transition-colors duration-ui-menu-item hover:bg-ui-menu-item-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-menu-item-focus disabled:cursor-not-allowed disabled:opacity-ui-menu-item-disabled"
          [disabled]="item.disabled"
          [smzTooltip]="item.tooltip"
          [ngClass]="item.styleClass"
          (click)="activate(item, $event)"
        >
          <ng-container [ngTemplateOutlet]="content" [ngTemplateOutletContext]="{ $implicit: item }" />
        </button>
      }
    </ng-template>

    <ng-template #content let-item>
      @if (item.icon) {
        <i [class]="item.icon" [ngClass]="item.iconClass" aria-hidden="true"></i>
      }
      @if (item.escape === false) {
        <span class="flex-1" [ngClass]="item.labelStyleClass" [innerHTML]="item.label"></span>
      }
      @else {
        <span class="flex-1" [ngClass]="item.labelStyleClass">{{ item.label }}</span>
      }
      @if (item.badge) {
        <span data-smz-part="badge" class="rounded-ui-menu-badge bg-ui-menu-badge px-ui-menu-badge-x text-ui-menu-badge-size text-ui-menu-badge" [ngClass]="item.badgeStyleClass">{{ item.badge }}</span>
      }
    </ng-template>

    <ng-template #list>
      <div
        role="menu"
        data-smz-part="root"
        class="min-w-ui-menu-min rounded-ui-menu border border-ui-menu bg-ui-menu p-ui-menu font-ui text-ui-menu"
        [class]="popup() ? 'shadow-ui-menu-popup' : ''"
        [ngClass]="styleClass()"
        [ngStyle]="style()"
      >
        @for (item of model(); track $index) {
          @if (item.visible !== false) {
            @if (item.separator) {
              <div role="separator" data-smz-part="separator" class="my-1 h-px bg-ui-menu-separator"></div>
            }
            @else if (item.items && item.items.length) {
              <div data-smz-part="group" class="px-ui-menu-group-x py-ui-menu-group-y text-ui-menu-group-size font-ui-menu-group text-ui-menu-group" [smzTooltip]="item.tooltip">{{ item.label }}</div>
              @for (child of item.items; track $index) {
                @if (child.visible !== false) {
                  @if (child.separator) {
                    <div role="separator" data-smz-part="separator" class="my-1 h-px bg-ui-menu-separator"></div>
                  }
                  @else {
                    <ng-container [ngTemplateOutlet]="row" [ngTemplateOutletContext]="{ $implicit: child }" />
                  }
                }
              }
            }
            @else {
              <ng-container [ngTemplateOutlet]="row" [ngTemplateOutletContext]="{ $implicit: item }" />
            }
          }
        }
      </div>
    </ng-template>

    @if (!popup()) {
      <ng-container [ngTemplateOutlet]="list" />
    }
  `,
})
export class SmzMenuListComponent implements OnDestroy {
  public readonly model = input<SmzUiMenuItem[] | null | undefined>([]);
  public readonly popup = input(false, { transform: booleanAttribute });
  public readonly style = input<Record<string, string | number | null> | null | undefined>(null);
  public readonly styleClass = input<string | null | undefined>('');
  public readonly autoZIndex = input(true, { transform: booleanAttribute });
  /** Aceitos por compatibilidade com o `p-menu`; sem efeito neste componente. */
  public readonly appendTo = input<unknown>(undefined);
  public readonly baseZIndex = input(0);

  public readonly shown = output<void>();
  public readonly hidden = output<void>();

  private readonly list = viewChild.required<TemplateRef<unknown>>('list');
  private readonly overlay = inject(Overlay);
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private overlayRef?: OverlayRef;
  private origin?: Element;

  public get visible(): boolean {
    return !!this.overlayRef;
  }

  public toggle(event: Event | null): void {
    if (this.overlayRef) this.hide();
    else this.show(event);
  }

  /** Abre o popup ancorado ao elemento do evento. */
  public show(event: Event | null, target?: Element): void {
    const anchor = target ?? (event?.currentTarget as Element | null) ?? (event?.target as Element | null) ?? this.host.nativeElement;
    this.open(anchor, anchor);
  }

  /**
   * Abre o popup alinhado na horizontal com o gatilho do evento, mas abaixo de `boundary` (uso tipico: a barra que
   * contem o gatilho, como a topbar da casca): o painel comeca na borda de baixo de `boundary`, nao na do gatilho.
   * Um novo clique no gatilho nao conta como clique fora; quem chama alterna com `visible` e `hide()`.
   */
  public showBelow(event: Event, boundary: Element): void {
    const trigger = (event.currentTarget as Element | null) ?? (event.target as Element | null) ?? this.host.nativeElement;
    const triggerRect = trigger.getBoundingClientRect();
    const boundaryRect = boundary.getBoundingClientRect();
    this.open({ x: triggerRect.left, y: boundaryRect.top, width: triggerRect.width, height: boundaryRect.height }, trigger);
  }

  /** Abre o popup nas coordenadas da tela (uso tipico: menu de contexto). */
  public showAt(x: number, y: number): void {
    this.open({ x, y, width: 0, height: 0 }, undefined);
  }

  public hide(): void {
    if (!this.overlayRef) return;
    SmzZIndex.clear(this.overlayRef.hostElement);
    this.overlayRef.dispose();
    this.overlayRef = undefined;
    this.origin = undefined;
    this.hidden.emit();
  }

  public ngOnDestroy(): void {
    this.overlayRef?.dispose();
    this.overlayRef = undefined;
  }

  protected activate(item: SmzUiMenuItem, event: Event): void {
    if (item.disabled) {
      event.preventDefault();
      return;
    }
    item.command?.({ originalEvent: event, item });
    if (this.popup()) this.hide();
  }

  private open(anchor: MenuAnchor, origin: Element | undefined): void {
    if (this.overlayRef) this.hide();
    this.origin = origin;

    this.overlayRef = this.overlay.create({
      positionStrategy: this.overlay
        .position()
        .flexibleConnectedTo(anchor as Element)
        .withPositions([...POSITIONS])
        .withPush(true),
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
      panelClass: 'my-ui-menu-popup-offset',
    });

    if (this.autoZIndex()) SmzZIndex.set('menu', this.overlayRef.hostElement, 1000 + this.baseZIndex());
    smzInheritThemeScope(this.overlayRef, origin ?? this.host.nativeElement);

    merge(
      this.overlayRef.outsidePointerEvents().pipe(filter((outside) => !this.origin?.contains(outside.target as Node))),
      this.overlayRef.keydownEvents().pipe(filter((key) => key.key === 'Escape')),
    ).subscribe(() => this.hide());

    this.overlayRef.attach(new TemplatePortal(this.list(), this.viewContainer));
    this.shown.emit();
  }
}
