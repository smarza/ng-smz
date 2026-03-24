/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, @typescript-eslint/explicit-member-accessibility, max-len */
import { Component, Input } from '@angular/core';
import { TooltipModule } from 'primeng/tooltip';
import { LabelTooltip } from '../models/label-tooltip';
import { CommonModule } from '@angular/common';
import { PopoverModule } from 'primeng/popover';
import { LabelPopover } from '../models/label-popover';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'smz-label',
  standalone: true,
  imports: [TooltipModule, CommonModule, PopoverModule, ButtonModule],
  host: { class: 'flex flex-row items-center' },
  template: `
    @if(showLabel) {
      <label [for]="propertyName" [innerHTML]="text"></label>

      @if(warning != null && warning.value != null) {
        <i class="ml-2" [ngClass]="warning.styleClass" [pTooltip]="warning.value" [tooltipPosition]="warning.position"></i>
      }

      @if(help != null) {
        <i class="ml-2" [ngClass]="help.styleClass" [pTooltip]="help.value" [tooltipPosition]="help.position"></i>
      }

      @if(popover != null) {
        <p-popover #op>
            <ng-template #content>
                <div [innerHTML]="popover.content"></div>
            </ng-template>
        </p-popover>
        <p-button [icon]="popover.buttonIcon" [rounded]="true" [text]="true" [styleClass]="popover.buttonStyleClass" (onClick)="op.show($event)" />
      }

    }
    `
})
export class LabelComponent {
    @Input() text: string;
    @Input() propertyName: string;
    @Input() showLabel = true;
    @Input() warning?: LabelTooltip;
    @Input() help?: LabelTooltip;
    @Input() popover?: LabelPopover;
}
