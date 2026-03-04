/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import { SmzCardActions } from '../../models/smz-cards-state';
import { SmzCardsView } from '../../models/smz-cards-types';
import { SmzCardsTemplate, SmzCardsTemplates } from '../../models/smz-cards-templates';

@Component({
  selector: 'smz-grid-item',
  templateUrl: 'grid-item.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  standalone: false
})

export class SmzGridItemComponent implements OnInit {
  @Input() public isDebug = false;
  @Input() public template: SmzCardsTemplates<unknown>;
  @Input() public buttons: SmzCardActions<any>;
  @Input() public menu: SmzCardActions<any>;
  @Input() public data: unknown;
  public type = SmzCardsTemplate;
  public mode = SmzCardsView.GRID;
  constructor() { }

  ngOnInit() {
  }
}