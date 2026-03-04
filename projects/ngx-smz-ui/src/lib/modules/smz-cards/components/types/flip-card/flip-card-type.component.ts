/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { ChangeDetectionStrategy, Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { SmzCardActions } from '../../../models/smz-cards-state';
import { SmzCardsView } from '../../../models/smz-cards-types';
import { FlipCardTemplate } from '../../../models/smz-cards-templates';
import { SmzCardsImageContent, SmzCardsTextContent } from '../../../models/smz-cards-contents';

@Component({
  selector: 'smz-flip-card-type',
  templateUrl: 'flip-card-type.component.html',
  styleUrls: ['flip-card-type.component.scss'],
  changeDetection: ChangeDetectionStrategy.Default,
  encapsulation: ViewEncapsulation.None,
  standalone: false
})

export class SmzFlipCardTypeComponent implements OnInit {
  @Input() public template: FlipCardTemplate<unknown>;
  @Input() public data: unknown;
  @Input() public mode: SmzCardsView;
  @Input() public isDebug = false;
  @Input() public buttons: SmzCardActions<any>;
  @Input() public menu: SmzCardActions<any>;
  public FlipCardTemplate: FlipCardTemplate<unknown>;
  public SmzCardsImageContent: SmzCardsImageContent<unknown>;
  public SmzCardsTextContent: SmzCardsTextContent<unknown>;
  public modes = SmzCardsView;
  constructor() { }

  ngOnInit() {
  }

  public flip(): void {

    if (this.template.back == null) {
      return;
    }

    const changes = this.template._context.flip(this.data);
    this.template.onChange(changes);
  }
}