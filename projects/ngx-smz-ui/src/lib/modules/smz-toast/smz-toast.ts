/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */

import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, inject, Input, NgZone, Output } from '@angular/core';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { SmzButtonComponent, SmzProgressBarComponent } from '@ngx-smz/ui-kit';

@Component({
  selector: 'smz-ui-toast',
  standalone: true,
  imports: [
    ToastModule,
    SmzButtonComponent,
    SmzProgressBarComponent
  ],
  template: `
  <!-- <p-toast /> -->
<p-toast position="bottom-right">
    <ng-template let-message #message>
      <span class="p-toast-message-icon">
        <i class="pi pi-info-circle"></i>
      </span>
      <div class="p-toast-message-text">
        <div class="p-toast-summary">{{ message.summary }}</div>
        <div class="p-toast-detail">{{ message.detail }}</div>
        <!-- <ui-progress-bar [value]="message.progress()" [style]="{ height: '6px' }" [showValue]="false"></ui-progress-bar> -->
      </div>
    </ng-template>
</p-toast>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,

})
export class SmzToastComponent {
  private readonly messageService = inject(MessageService);
}