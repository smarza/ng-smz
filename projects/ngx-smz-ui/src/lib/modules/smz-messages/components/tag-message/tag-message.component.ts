/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type, @angular-eslint/component-class-suffix */
import { Component,Input,ChangeDetectionStrategy, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'smz-tag-message',
  template: `
        @if (severity) {
          <div
            aria-live="polite"
            [ngStyle]="style"
            [class]="'p-inline-message p-component p-inline-message p-inline-message-' + severity + ' ' + styleClass"
            [ngClass]="{ 'w-full': grow }">
            @if (icon) {
              <span class="p-inline-message-icon" [ngClass]="icon"></span>
            }
            @if (!escape) {
              <div>
                @if (!escape) {
                  <span class="p-inline-message-text" [innerHTML]="text"></span>
                }
              </div>
            } @else {
              @if (escape) {
                <span class="p-inline-message-text">{{text}}</span>
              }
            }
          </div>
        }
        `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['./tag-message.component.css'],
  standalone: false
})
export class SmzTagMessage {

    @Input() severity: string;

    @Input() text: string;

    @Input() escape = true;
    @Input() grow = true;

    @Input() style: any;

    @Input() styleClass: string;

    @Input() icon: any;

}