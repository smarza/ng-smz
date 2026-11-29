import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzToastContainerComponent } from '@ngx-smz/ui-kit';

/** Container de toasts da biblioteca (canto inferior direito). As mensagens vem do `SmzMessageService`. */
@Component({
  selector: 'smz-ui-toast',
  standalone: true,
  imports: [SmzToastContainerComponent],
  template: '<ui-toast position="bottom-right" />',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SmzToastComponent {
}
