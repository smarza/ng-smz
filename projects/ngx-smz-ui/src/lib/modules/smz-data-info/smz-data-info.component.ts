/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { AfterContentInit, Component, ContentChildren, EventEmitter, Input, OnInit, Output, QueryList, TemplateRef, ViewEncapsulation } from '@angular/core';
import { SmzTemplateDirective } from '@ngx-smz/ui-kit';

@Component({
  selector: 'smz-data-info',
  templateUrl: 'smz-data-info.component.html',
  /*
   * O título lê `dataInfo.title.fontSize` com especificidade baixa (dois seletores de elemento, sem classe): vence a
   * regra `h3` da casca, que dava o tamanho de antes, e perde para regras do app com classe, como faz o título hoje.
   */
  styles: ['smz-data-info h3 { font-size: var(--smz-data-info-title-font-size, var(--smz-layout-heading-h3-font-size, 1.75rem)); }'],
  encapsulation: ViewEncapsulation.None,
  standalone: false
})

export class SmzDataInfoComponent implements OnInit, AfterContentInit {
  @ContentChildren(SmzTemplateDirective) templates: QueryList<SmzTemplateDirective>;
  @Input() public image: string;
  @Input() public message: string;
  @Input() public actions: { label: string, icon?: string, callback: (event: MouseEvent) => void }[];
  @Input() public callbackInfo: string;
  @Input() public callbackLabel: string;
  @Output() public clicked: EventEmitter<MouseEvent> = new EventEmitter<MouseEvent>();
  public actionsTemplate: TemplateRef<any>;
  public ngOnInit(): void {

  }

  public ngAfterContentInit() {

    this.templates.forEach((item) => {
      switch (item.getType()) {

      case 'actions':
        this.actionsTemplate = item.template;
        break;

      }
    });

  }
}