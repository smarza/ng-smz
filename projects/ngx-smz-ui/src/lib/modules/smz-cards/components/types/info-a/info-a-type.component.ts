/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import { SmzCardActions } from '../../../models/smz-cards-state';
import { SmzCardsView } from '../../../models/smz-cards-types';
import { InfoATemplate } from '../../../models/smz-cards-templates';

@Component({
  selector: 'smz-info-a-type',
  templateUrl: 'info-a-type.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})

export class SmzInfoATypeComponent implements OnInit {
  @Input() public template: InfoATemplate<unknown>;
  @Input() public data: unknown;
  @Input() public mode: SmzCardsView;
  @Input() public isDebug = false;
  @Input() public buttons: SmzCardActions<any>;
  @Input() public menu: SmzCardActions<any>;
  public InfoATemplate: InfoATemplate<unknown>;
  public modes = SmzCardsView;
  constructor() { }

  ngOnInit() {
  }
}