/* eslint-disable @typescript-eslint/typedef -- utilitario portado, tipos implicitos */
/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, max-len */

const FOCUSABLE_FILTER = ':not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])';

/**
 * Utilitarios de DOM usados pelos componentes que manipulam elementos diretamente (tabela, dialog, menu).
 * Substitui o `DomHandler` do PrimeNG, com os mesmos nomes e semantica dos metodos usados.
 */
export class SmzDomHandler {
  private static classes(value: string): string[] {
    return value.split(/\s+/).filter(Boolean);
  }

  public static hasClass(element: any, className: string): boolean {
    if (!element || !className) return false;
    return element.classList
      ? element.classList.contains(className)
      : new RegExp('(^| )' + className + '( |$)', 'gi').test(element.className);
  }

  public static addClass(element: any, className: string): void {
    if (!element || !className) return;
    if (element.classList) element.classList.add(...SmzDomHandler.classes(className));
    else element.className += ' ' + className;
  }

  public static removeClass(element: any, className: string): void {
    if (!element || !className) return;
    if (element.classList) element.classList.remove(...SmzDomHandler.classes(className));
    else element.className = element.className.replace(new RegExp('(^|\\b)' + className.split(' ').join('|') + '(\\b|$)', 'gi'), ' ');
  }

  public static invokeElementMethod(element: any, methodName: string, args?: any[]): void {
    element[methodName](...(args ?? []));
  }

  public static find(element: any, selector: string): any {
    return element.querySelectorAll(selector);
  }

  public static findSingle(element: any, selector: string): any {
    return element ? element.querySelector(selector) : null;
  }

  public static matches(element: any, selector: string): boolean {
    return element?.matches ? element.matches(selector) : false;
  }

  public static index(element: any): number {
    const children = element.parentNode.childNodes;
    let count = 0;
    for (let i = 0; i < children.length; i++) {
      if (children[i] === element) return count;
      if (children[i].nodeType === 1) count++;
    }
    return -1;
  }

  public static indexWithinGroup(element: any, attributeName: string): number {
    const children = element?.parentNode ? SmzDomHandler.find(element.parentNode, `[${attributeName}]`) : [];
    let count = 0;
    for (let i = 0; i < children.length; i++) {
      if (children[i] === element) return count;
      if (children[i].nodeType === 1) count++;
    }
    return -1;
  }

  public static appendChild(element: any, target: any): void {
    if (SmzDomHandler.isElement(target)) target.appendChild(element);
    else if (target && target.el && target.el.nativeElement) target.el.nativeElement.appendChild(element);
    else if (target === 'body') document.body.appendChild(element);
    else if (typeof target === 'string' && document.querySelector(target)) (document.querySelector(target) as Element).appendChild(element);
    else throw new Error('Cannot append ' + target + ' to ' + element);
  }

  public static isElement(obj: any): boolean {
    return typeof HTMLElement === 'object' ? obj instanceof HTMLElement : !!obj && typeof obj === 'object' && obj.nodeType === 1 && typeof obj.nodeName === 'string';
  }

  public static getOuterWidth(element: any, margin?: boolean): number {
    if (!element) return 0;
    let width = element.offsetWidth;
    if (margin) {
      const style = getComputedStyle(element);
      width += parseFloat(style.marginLeft) + parseFloat(style.marginRight);
    }
    return width;
  }

  public static getOuterHeight(element: any, margin?: boolean): number {
    if (!element) return 0;
    let height = element.offsetHeight;
    if (margin) {
      const style = getComputedStyle(element);
      height += parseFloat(style.marginTop) + parseFloat(style.marginBottom);
    }
    return height;
  }

  public static getOffset(element: any): { top: any; left: any } {
    if (!element) return { top: 'auto', left: 'auto' };
    const rect = element.getBoundingClientRect();
    return {
      top: rect.top + (window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0),
      left: rect.left + (window.scrollX || document.documentElement.scrollLeft || document.body.scrollLeft || 0),
    };
  }

  public static getWindowScrollTop(): number {
    return (window.scrollY || document.documentElement.scrollTop || 0) - (document.documentElement.clientTop || 0);
  }

  public static getWindowScrollLeft(): number {
    return (window.scrollX || document.documentElement.scrollLeft || 0) - (document.documentElement.clientLeft || 0);
  }

  public static getViewport(): { width: number; height: number } {
    return {
      width: window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth,
      height: window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight,
    };
  }

  public static getHiddenElementDimensions(element: any): { width: number; height: number } {
    const original = { display: element.style.display, visibility: element.style.visibility };
    element.style.visibility = 'hidden';
    element.style.display = 'block';
    const dimensions = { width: element.offsetWidth, height: element.offsetHeight };
    element.style.display = original.display;
    element.style.visibility = original.visibility;
    return dimensions;
  }

  public static getHiddenElementOuterWidth(element: any): number {
    const original = { display: element.style.display, visibility: element.style.visibility };
    element.style.visibility = 'hidden';
    element.style.display = 'block';
    const width = element.offsetWidth;
    element.style.display = original.display;
    element.style.visibility = original.visibility;
    return width;
  }

  public static getHiddenElementOuterHeight(element: any): number {
    const original = { display: element.style.display, visibility: element.style.visibility };
    element.style.visibility = 'hidden';
    element.style.display = 'block';
    const height = element.offsetHeight;
    element.style.display = original.display;
    element.style.visibility = original.visibility;
    return height;
  }

  public static isVisible(element: any): boolean {
    return !!element && element.offsetParent !== null;
  }

  public static isTouchDevice(): boolean {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  }

  public static clearSelection(): void {
    const selection = window.getSelection?.();
    if (!selection) return;
    if (selection.empty) selection.empty();
    else if (selection.removeAllRanges && selection.rangeCount > 0 && selection.getRangeAt(0).getClientRects().length > 0) selection.removeAllRanges();
  }

  public static getFocusableElements(element: any, selector = ''): any[] {
    const nodes = SmzDomHandler.find(
      element,
      `button${FOCUSABLE_FILTER}${selector}, [href][clientHeight][clientWidth]${FOCUSABLE_FILTER}${selector}, ` +
        `input${FOCUSABLE_FILTER}${selector}, select${FOCUSABLE_FILTER}${selector}, textarea${FOCUSABLE_FILTER}${selector}, ` +
        `[tabIndex]${FOCUSABLE_FILTER}${selector}, [contenteditable]${FOCUSABLE_FILTER}${selector}`,
    );

    const visible: any[] = [];
    for (const node of nodes) {
      const style = getComputedStyle(node);
      if (SmzDomHandler.isVisible(node) && style.display !== 'none' && style.visibility !== 'hidden') visible.push(node);
    }
    return visible;
  }

  /** Posiciona `element` (position: absolute no body) abaixo de `target`, invertendo se nao couber. */
  public static absolutePosition(element: any, target: any, gutter = true): void {
    const dimensions = element.offsetParent
      ? { width: element.offsetWidth, height: element.offsetHeight }
      : SmzDomHandler.getHiddenElementDimensions(element);
    const targetHeight = target.offsetHeight;
    const targetRect = target.getBoundingClientRect();
    const scrollTop = SmzDomHandler.getWindowScrollTop();
    const scrollLeft = SmzDomHandler.getWindowScrollLeft();
    const viewport = SmzDomHandler.getViewport();
    let top: number;
    let left: number;

    if (targetRect.top + targetHeight + dimensions.height > viewport.height) {
      top = targetRect.top + scrollTop - dimensions.height;
      element.style.transformOrigin = 'bottom';
      if (top < 0) top = scrollTop;
    }
    else {
      top = targetHeight + targetRect.top + scrollTop;
      element.style.transformOrigin = 'top';
    }

    const horizontalOverflow = targetRect.left + dimensions.width - viewport.width;
    if (dimensions.width > viewport.width) left = scrollLeft;
    else if (horizontalOverflow > 0) left = Math.max(0, targetRect.left + scrollLeft - horizontalOverflow);
    else left = targetRect.left + scrollLeft;

    element.style.top = top + 'px';
    element.style.left = left + 'px';
    if (!gutter) element.style.marginTop = '0px';
  }

  /** Posiciona `element` relativo ao seu offsetParent, abaixo de `target`. */
  public static relativePosition(element: any, target: any, gutter = true): void {
    const parentOffset = element.offsetParent ? null : SmzDomHandler.getHiddenElementDimensions(element);
    const elementHeight = parentOffset ? parentOffset.height : element.offsetHeight;
    const elementWidth = parentOffset ? parentOffset.width : element.offsetWidth;
    const targetHeight = target.offsetHeight;
    const targetRect = target.getBoundingClientRect();
    const viewport = SmzDomHandler.getViewport();
    let top: number;
    let left: number;

    if (targetRect.top + targetHeight + elementHeight > viewport.height) {
      top = -elementHeight;
      element.style.transformOrigin = 'bottom';
      if (targetRect.top + top < 0) top = -targetRect.top;
    }
    else {
      top = targetHeight;
      element.style.transformOrigin = 'top';
    }

    if (elementWidth > viewport.width) left = targetRect.left * -1;
    else if (targetRect.left + elementWidth > viewport.width) left = (targetRect.left + elementWidth - viewport.width) * -1;
    else left = 0;

    element.style.top = top + 'px';
    element.style.left = left + 'px';
    if (!gutter) element.style.marginTop = '0px';
  }
}

const OVERFLOW_PATTERN = /(auto|scroll)/;

function scrollableParents(element: any): any[] {
  const parents: any[] = [];
  let parent = element?.parentNode;
  while (parent && parent.nodeType === 1) {
    const style = getComputedStyle(parent);
    if (OVERFLOW_PATTERN.test(style.overflow + style.overflowX + style.overflowY)) parents.push(parent);
    parent = parent.parentNode;
  }
  parents.push(window);
  return parents;
}

/**
 * Dispara `listener` quando qualquer ancestral rolavel de `element` rola (usado para fechar overlays conectados).
 * Substitui o `ConnectedOverlayScrollHandler` do PrimeNG.
 */
export class SmzConnectedOverlayScrollHandler {
  private parents: any[] | null = null;

  constructor(private element: any, private listener: () => void = () => undefined) {
  }

  public bindScrollListener(): void {
    this.parents ??= scrollableParents(this.element);
    for (const parent of this.parents) parent.addEventListener('scroll', this.listener);
  }

  public unbindScrollListener(): void {
    for (const parent of this.parents ?? []) parent.removeEventListener('scroll', this.listener);
  }

  public destroy(): void {
    this.unbindScrollListener();
    this.element = null;
    this.parents = null;
  }
}
