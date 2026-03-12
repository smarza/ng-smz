/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import { SmzCardsTextContent } from '../../../models/smz-cards-contents';

@Component({
  selector: 'smz-text-content',
  templateUrl: 'text-content.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})

export class SmzTextContentComponent implements OnInit {
  @Input() public content: SmzCardsTextContent<unknown>;
  @Input() public data: unknown;
  constructor() { }

  ngOnInit() {
  }
}