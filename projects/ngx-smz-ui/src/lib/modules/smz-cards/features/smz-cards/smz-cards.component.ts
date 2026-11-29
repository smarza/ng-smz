/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { AfterContentInit, AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ContentChildren, ElementRef, inject, Input, OnInit, QueryList, Renderer2, TemplateRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { isEmpty } from 'lodash-es';
import { SmzDataViewComponent, SmzTemplateDirective } from '@ngx-smz/ui-kit';
import { hasCardsGlobalFilterPaths, SmzCardsSource, SmzCardsState } from '../../models/smz-cards-state';

@Component({
  selector: 'smz-ui-cards',
  templateUrl: './smz-cards.component.html',
  styleUrls: ['./smz-cards.component.scss'],
  changeDetection: ChangeDetectionStrategy.Default,
  encapsulation: ViewEncapsulation.None,
  standalone: false
})

export class SmzCardsComponent implements OnInit, AfterContentInit, AfterViewInit {
  private readonly renderer = inject(Renderer2);
  private readonly cdr = inject(ChangeDetectorRef);
  @ViewChild(SmzDataViewComponent) public dataView: SmzDataViewComponent;
  @ContentChildren(SmzTemplateDirective) templates: QueryList<SmzTemplateDirective>;
  @Input() public state: SmzCardsState<any>;
  public headerTemplate: TemplateRef<any>;
  public contentTemplates: { type: string, template: TemplateRef<any> }[] = [];

  ngOnInit() {
    if (this.state?.isDebug) {
      console.log('state', this.state);
    }
  }

  public ngAfterContentInit() {

    this.templates.forEach((item) => {

      const templateName = item.getType();
      if (templateName.includes('type')) {
        const type = templateName.split(':')[1];

        this.contentTemplates.push({
          type,
          template: item.template
        });
      }
      else {
        switch (templateName) {
        case 'header':
          this.headerTemplate = item.template;
          break;
        }
      }

    });

  }

  public ngAfterViewInit(): void {

    if (!isEmpty(this.state.view.dataViewContentStyles)) {

      if (this.dataView != null) {
        const element = this.dataView.el.nativeElement as HTMLElement;
        const container = element.getElementsByClassName('p-dataview-content')[0];
        const styles = this.state.view.dataViewContentStyles.split(' ');

        styles
          .filter(x => !isEmpty(x))
          .forEach(style => {
            this.renderer.addClass(container.firstElementChild, style);
          });
      }

    }

  }

  public updateMainSource(event: { value: SmzCardsSource<any> }): void {
    this.state.items$ = event.value.items$;
    this.cdr.markForCheck();
  }

  public filterGlobally(value: string): void {
    if (!hasCardsGlobalFilterPaths(this.state?.view?.filterBy)) {
      return;
    }

    this.dataView.filter(value);
  }
}