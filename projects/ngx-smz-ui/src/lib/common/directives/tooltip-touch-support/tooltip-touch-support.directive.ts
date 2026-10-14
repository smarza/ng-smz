/* eslint-disable @angular-eslint/directive-selector -- legacy selector */
import { Directive, HostBinding, OnInit, inject } from '@angular/core';
import { SmzTooltipDirective } from '@ngx-smz/ui-kit';

@Directive({
  selector: '[appTooltipTouchSupport]',
  standalone: false
})
export class TooltipTouchSupportDirective implements OnInit {
  @HostBinding('tabindex') public tabindex = '0';
  @HostBinding('style.outline') public outline = '0';
  @HostBinding('style.cursor') public cursor = 'pointer';
  public readonly tooltip = inject(SmzTooltipDirective);

  public ngOnInit(): void {
    this.tooltip.configure({ tooltipPosition: 'bottom', tooltipEvent: 'focus', escape: false });
  }
}
