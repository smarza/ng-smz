/* eslint-disable @angular-eslint/directive-selector -- legacy selector */
import { Directive, ElementRef, HostListener, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[tableItemAction]',
  standalone: false
})
export class TableItemActionsDirective implements OnInit {
  @Input() public isClickable: boolean;
  @Input() public item: Record<string, unknown>;
  @Input() public callback: (event: unknown) => void;
  @Input() public expandRowOnClick: boolean;

  constructor(private renderer: Renderer2, private hostElement: ElementRef) {
  }

  public ngOnInit(): void {
    if (this.isClickable) {
      this.renderer.addClass(this.hostElement.nativeElement, 'clickable');
    }
  }

  @HostListener('click', ['$event'])
  public onClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const srcElement = event.srcElement as HTMLElement | null;
    const isMenu = srcElement?.id === 'action-button'
      || target?.parentElement?.id === 'action-button'
      || srcElement?.parentElement?.parentElement?.id === 'action-button';

    if (!isMenu && this.isClickable && this.callback != null) {
      this.callback(this.item);
    }

    if (!isMenu && this.expandRowOnClick) {
      const expanded = (this.item as Record<string, boolean>)['_isExpanded'] as boolean | undefined;
      (this.item as Record<string, boolean>)['_isExpanded'] = !expanded;
    }
  }
}