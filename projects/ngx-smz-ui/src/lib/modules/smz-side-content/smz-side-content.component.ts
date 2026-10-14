/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type, @angular-eslint/no-output-on-prefix */
import { AfterContentInit, Component, ContentChildren, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, QueryList, SimpleChanges, TemplateRef, ViewEncapsulation } from '@angular/core';
import { Store } from '@ngxs/store';
import { LayoutUiActions } from '../../state/ui/layout/layout.actions';
import { SmzSideContent, SmzSideContentDefault } from './models/side-content';
import { SmzTemplateDirective } from '@ngx-smz/ui-kit';

@Component({
  selector: 'smz-side-content',
  templateUrl: 'smz-side-content.component.html',
  styleUrls: ['smz-side-content.component.scss'],
  encapsulation: ViewEncapsulation.None,
  standalone: false
})

export class SmzSideContentComponent implements OnInit, AfterContentInit, OnChanges, OnDestroy {
  @ContentChildren(SmzTemplateDirective) templates: QueryList<SmzTemplateDirective>;
  @Input() public config: SmzSideContent;
  @Input() public visible = false;
  @Input() public position: 'left' | 'right';
  @Input() public overlay: boolean;
  @Input() public appendToBody = false;
  @Output() public clicked: EventEmitter<void> = new EventEmitter<void>();
  @Output() public onHide: EventEmitter<void> = new EventEmitter<void>();
  public defaultConfig = SmzSideContentDefault;
  public contentTemplate: TemplateRef<any>;
  constructor(private store: Store) { }
  public ngOnInit(): void {

  }

  public ngOnChanges(changes: SimpleChanges): void {
    if (changes['visible']?.isFirstChange()) {
      this.appendToBody = changes['visible'].currentValue;
      this.store.dispatch(new LayoutUiActions.RestoreLayoutPosition());
      return;
    }

    if (changes['overlay'] != null) {
      const overlay: boolean = changes['overlay'].currentValue;

      if (overlay) {
        this.store.dispatch(new LayoutUiActions.RestoreLayoutPosition());
      }
      else {
        if (this.position === 'left') {
          this.store.dispatch(new LayoutUiActions.MoveLayout('shift-content-right'));
        }
        else if (this.position === 'right') {
          this.store.dispatch(new LayoutUiActions.MoveLayout('shift-content-left'));
        }
        else {
          this.store.dispatch(new LayoutUiActions.RestoreLayoutPosition());
        }
      }
    }
    else if (changes['visible'] != null) {
      const visible: boolean = changes['visible'].currentValue;

      this.appendToBody = visible;

      if (!visible || this.overlay) {
        this.store.dispatch(new LayoutUiActions.RestoreLayoutPosition());
      }
      else {
        if (this.position === 'left') {
          this.store.dispatch(new LayoutUiActions.MoveLayout('shift-content-right'));
        }
        else if (this.position === 'right') {
          this.store.dispatch(new LayoutUiActions.MoveLayout('shift-content-left'));
        }
        else {
          this.store.dispatch(new LayoutUiActions.RestoreLayoutPosition());
        }
      }
    }
    else if (changes['position'] != null) {
      if (!this.visible || this.overlay) {
        this.store.dispatch(new LayoutUiActions.RestoreLayoutPosition());
      }
      else if (this.position === 'left') {
        this.store.dispatch(new LayoutUiActions.MoveLayout('shift-content-right'));
      }
      else if (this.position === 'right') {
        this.store.dispatch(new LayoutUiActions.MoveLayout('shift-content-left'));
      }
      else {
        this.store.dispatch(new LayoutUiActions.RestoreLayoutPosition());
      }

    }

  }

  public ngAfterContentInit() {
    this.templates.forEach((item) => {
      switch (item.getType()) {
      case 'content':
        this.contentTemplate = item.template;
        break;
      }
    });
  }

  public ngOnDestroy(): void {
    this.store.dispatch(new LayoutUiActions.RestoreLayoutPosition());
  }
}