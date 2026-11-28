import { DOCUMENT } from '@angular/common';
import { DestroyRef, Injectable, Signal, inject, signal } from '@angular/core';
import { SmzThemeEditorInspection, smzThemeEditorFindPart, smzThemeEditorInspect } from './theme-editor-inspector';

/** Anything inside these is the editor itself (the panel and the overlays opened from it): never picked, never blocked. */
const EDITOR_SELECTOR = 'smz-theme-editor-panel, [data-smz-theme-scope^="smz-theme-editor-"], [data-smz-theme-editor-ui]';
/** Events of the page swallowed while picking, so a click selects the element instead of using it. */
const BLOCKED_EVENTS = ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'dblclick', 'contextmenu'] as const;
const HIGHLIGHT_CLASS = 'pointer-events-none absolute box-border border-dashed border-ui-theme-editor-inspector-highlight border-ui-theme-editor-inspector-highlight-width z-ui-theme-editor';

/**
 * Element picker of the inspector: while active, the element under the pointer that has a `data-smz-part` is
 * outlined, and a click selects it (the click does not reach the app). Escape, a click on the button again or
 * leaving the tab turns it off. Every listener is on `document` in the capture phase and removed by `stop()`.
 */
@Injectable({ providedIn: 'root' })
export class SmzThemeEditorPickerService {
  private readonly document = inject(DOCUMENT);
  private readonly picking = signal(false);
  private readonly selected = signal<SmzThemeEditorInspection<Element> | null>(null);
  private readonly miss = signal(false);
  private box: HTMLElement | null = null;
  private outlined: Element | null = null;
  private attached = false;
  private previousCursor = '';

  /** `true` while the next click on the page selects an element. */
  public readonly active: Signal<boolean> = this.picking.asReadonly();
  /** Element selected last and its tokens; `null` before the first selection. */
  public readonly selection: Signal<SmzThemeEditorInspection<Element> | null> = this.selected.asReadonly();

  /** `true` when the last click of the picker fell on an element no component token styles. */
  public readonly missed: Signal<boolean> = this.miss.asReadonly();

  private readonly onMove = (event: Event): void => {
    const target = this.pageTarget(event);
    this.outline(target == null ? this.selected()?.element ?? null : smzThemeEditorFindPart(target));
  };

  private readonly onClick = (event: Event): void => {
    const target = this.pageTarget(event);
    if (target == null) return;
    this.swallow(event);
    this.miss.set(!this.select(target));
    this.stop();
  };

  private readonly onBlocked = (event: Event): void => {
    if (this.pageTarget(event) != null) this.swallow(event);
  };

  private readonly onKey = (event: KeyboardEvent): void => {
    if (event.key !== 'Escape') return;
    this.swallow(event);
    this.stop();
  };

  private readonly onViewport = (): void => this.place();

  constructor() {
    inject(DestroyRef).onDestroy(() => this.detach());
  }

  /** Called by the inspector tab when it is shown: the outline of the selected element comes back. */
  public attach(): void {
    this.attached = true;
    const view = this.document.defaultView;
    view?.addEventListener('resize', this.onViewport);
    view?.addEventListener('scroll', this.onViewport, true);
    this.outline(this.selected()?.element ?? null);
  }

  /** Called by the inspector tab when it goes away: stops picking and removes the outline. The selection is kept. */
  public detach(): void {
    this.stop();
    this.attached = false;
    const view = this.document.defaultView;
    view?.removeEventListener('resize', this.onViewport);
    view?.removeEventListener('scroll', this.onViewport, true);
    this.box?.remove();
    this.box = null;
    this.outlined = null;
  }

  public start(): void {
    if (this.picking()) return;
    this.picking.set(true);
    this.miss.set(false);
    this.document.addEventListener('mousemove', this.onMove, true);
    this.document.addEventListener('click', this.onClick, true);
    this.document.addEventListener('keydown', this.onKey, true);
    for (const name of BLOCKED_EVENTS) this.document.addEventListener(name, this.onBlocked, true);
    this.previousCursor = this.document.documentElement.style.cursor;
    this.document.documentElement.style.cursor = 'crosshair';
  }

  public stop(): void {
    if (!this.picking()) return;
    this.picking.set(false);
    this.document.removeEventListener('mousemove', this.onMove, true);
    this.document.removeEventListener('click', this.onClick, true);
    this.document.removeEventListener('keydown', this.onKey, true);
    for (const name of BLOCKED_EVENTS) this.document.removeEventListener(name, this.onBlocked, true);
    this.document.documentElement.style.cursor = this.previousCursor;
    this.outline(this.selected()?.element ?? null);
  }

  public toggle(): void {
    if (this.picking()) this.stop();
    else this.start();
  }

  /**
   * Selects an element of the page (the picker calls it on click; a test or a gallery scene may call it directly).
   * Returns `false`, and keeps the previous selection, when no component token styles the element.
   */
  public select(element: Element | null): boolean {
    const inspection = smzThemeEditorInspect(element);
    if (inspection == null) return false;
    this.selected.set(inspection);
    this.outline(inspection.element);

    return true;
  }

  public clear(): void {
    this.selected.set(null);
    this.miss.set(false);
    this.outline(null);
  }

  /** Target of an event when it is an element of the page; `null` for the editor's own UI. */
  private pageTarget(event: Event): Element | null {
    const target = event.target;
    if (!(target instanceof Element) || target.closest(EDITOR_SELECTOR) != null) return null;

    return target;
  }

  private swallow(event: Event): void {
    event.preventDefault();
    event.stopImmediatePropagation();
  }

  private outline(element: Element | null): void {
    this.outlined = element != null && element.isConnected && this.attached ? element : null;
    this.place();
  }

  /** Puts the outline box over the outlined element, in document coordinates (it scrolls with the page). */
  private place(): void {
    const element = this.outlined;
    if (element == null || !element.isConnected) {
      this.box?.remove();
      this.box = null;

      return;
    }
    if (this.box == null) {
      this.box = this.document.createElement('div');
      this.box.className = HIGHLIGHT_CLASS;
      this.box.setAttribute('aria-hidden', 'true');
      this.box.setAttribute('data-smz-theme-editor-ui', 'inspector-highlight');
      this.document.body.appendChild(this.box);
    }
    const view = this.document.defaultView;
    const rect = element.getBoundingClientRect();
    const style = this.box.style;
    style.left = `${rect.left + (view?.scrollX ?? 0)}px`;
    style.top = `${rect.top + (view?.scrollY ?? 0)}px`;
    style.width = `${rect.width}px`;
    style.height = `${rect.height}px`;
  }
}
