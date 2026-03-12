/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Component, Input, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { SmzCardsImageContent } from '../../../models/smz-cards-contents';

@Component({
  selector: 'smz-image-content',
  templateUrl: 'image-content.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})

export class SmzImageContentComponent implements OnInit {
  @Input() public content: SmzCardsImageContent<unknown>;
  @Input() public data: unknown;
  constructor() { }

  ngOnInit() {
  }
}