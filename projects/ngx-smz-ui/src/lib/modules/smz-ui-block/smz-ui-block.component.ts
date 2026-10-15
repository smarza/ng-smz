/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SmzUiBlockService } from './smz-ui-block.service';

export interface SmzUiBlockConfig {
  key: string;
  component: any;
  blocked: boolean;
}

@Component({
  selector: 'smz-ui-block',
  template: `
  @for (block of service.blocks; track block) {
    <ui-block-ui [target]="block.component" [blocked]="block.blocked">
      <i class="fa-solid fa-lock" style="font-size: 2rem"></i>
    </ui-block-ui>
  }
  `,
  standalone: false
})

export class SmzUiBlockComponent implements OnInit {

  constructor(public service: SmzUiBlockService, private cdf: ChangeDetectorRef) { }

  ngOnInit() {
    this.service.onChanges.subscribe(() => {
      this.cdf.markForCheck();
    });
  }
}