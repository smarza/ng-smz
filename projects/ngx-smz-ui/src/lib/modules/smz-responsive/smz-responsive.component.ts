/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { CommonModule } from '@angular/common';
import { AfterContentInit, ChangeDetectionStrategy, Component, ContentChildren, QueryList, TemplateRef } from '@angular/core';
import { NgIfLandscapeDirectiveModule } from '../../common/directives/ng-if-landscape/ng-if-landscape.directive';
import { NgIfPortraitDirectiveModule } from '../../common/directives/ng-if-portrait/ng-if-portrait.directive';
import { SmzTemplateDirective } from '@ngx-smz/ui-kit';

@Component({
  selector: 'smz-responsive',
  template: `

  <ng-container *ngIfLandscape>
    <ng-container *ngTemplateOutlet="landscapeTemplate"></ng-container>
  </ng-container>


  <ng-container *ngIfPortrait>
    <ng-container *ngTemplateOutlet="portraitTemplate"></ng-container>
  </ng-container>

  `,
  imports: [CommonModule, NgIfLandscapeDirectiveModule, NgIfPortraitDirectiveModule],
  changeDetection: ChangeDetectionStrategy.Default
})

export class SmzResponsiveComponent implements AfterContentInit {
  @ContentChildren(SmzTemplateDirective) templates: QueryList<SmzTemplateDirective>;
  public landscapeTemplate: TemplateRef<any>;
  public portraitTemplate: TemplateRef<any>;
  constructor() {
  }

  public ngAfterContentInit() {
    this.templates.forEach((item) => {
      switch (item.getType()) {
      case 'landscape':
        this.landscapeTemplate = item.template;
        break;
      case 'portrait':
        this.portraitTemplate = item.template;
        break;
      }
    });
  }
}