/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { AfterContentInit, ChangeDetectorRef, Component, ContentChildren, ElementRef, Input, QueryList, Renderer2, TemplateRef, ViewChild, OnDestroy } from '@angular/core';
import { SmzTemplateDirective } from '@ngx-smz/ui-kit';
import { ColumnFilter, isInsideCdkOverlay } from '../ui-table/ui-table';

@Component({
  selector: 'smz-column-filter',
  template: `
  <div (click)="bindDocumentClickListener()">
    <p-columnFilter
      [currency]="currency"
      [display]="display"
      [field]="field"
      [matchMode]="matchMode"
      [showAddButton]="showAddButton"
      [showMatchModes]="showMatchModes"
      [showOperator]="showOperator"
      [showApplyButton]="showApplyButton"
      [type]="type">
      <!-- TODO: [showTime]="showTime" -->

      @if (headerTemplate) {
        <ng-template smzTemplate="header">
          <ng-container *ngTemplateOutlet="headerTemplate"></ng-container>
        </ng-template>
      }

      @if (filterTemplate) {
        <ng-template smzTemplate="filter" let-value let-filter="filterCallback">
          <ng-container *ngTemplateOutlet="filterTemplate; context: { $implicit: value, filter: filter }"></ng-container>
        </ng-template>
      }

    </p-columnFilter>
    <div>`,
  standalone: false
})

export class SmzColumnFilterComponent implements AfterContentInit, OnDestroy {
  @ContentChildren(SmzTemplateDirective) templates: QueryList<SmzTemplateDirective>;
  @ViewChild(ColumnFilter) public columnFilter: ColumnFilter;
  @Input() public currency: string;
  @Input() public display = 'menu';
  @Input() public field: string;
  @Input() public matchMode: string;
  @Input() public showAddButton = true;
  @Input() public showMatchModes = true;
  @Input() public showOperator = true;
  /** Padrao `false`: todos os filtros de coluna do smz aplicam na hora (sem botao "Aplicar"), de forma consistente. */
  @Input() public showApplyButton = false;
  @Input() public type = 'text';
  @Input() public showTime = false;
  public documentClickListener: any;
  public headerTemplate: TemplateRef<any>;
  public filterTemplate: TemplateRef<any>;

  constructor(public el: ElementRef, public renderer: Renderer2, private cdf: ChangeDetectorRef) { }

  public ngAfterContentInit() {

    this.templates.forEach((item) => {
      switch (item.getType()) {

      case 'header':
        this.headerTemplate = item.template;
        break;

      case 'filter':
        this.filterTemplate = item.template;
        break;
      }
    });
  }

  public bindDocumentClickListener() {

    if (!this.documentClickListener) {
      const documentTarget: any = this.el ? this.el.nativeElement.ownerDocument : 'document';

      this.documentClickListener = this.renderer.listen(documentTarget, 'mousedown', event => {

        if (this.columnFilter.overlay == null) {
          this.unbindDocumentClickListener();
        }
        else if (this.isOutsideClicked(event)) {
          this.hide();
        }

      });
    }
  }

  public unbindDocumentClickListener(): void {
    if (this.documentClickListener) {
      this.documentClickListener();
      this.documentClickListener = null;
    }
  }

  public isOutsideClicked(event): boolean {
    return !(isInsideCdkOverlay(event) || this.columnFilter.overlay.isSameNode(event.target) || this.columnFilter.overlay.contains(event.target));
  }

  public hide(): void {
    this.columnFilter.hide();
    this.unbindDocumentClickListener();
    this.cdf.markForCheck();
  }

  public ngOnDestroy(): void {
    this.unbindDocumentClickListener();
  }
}