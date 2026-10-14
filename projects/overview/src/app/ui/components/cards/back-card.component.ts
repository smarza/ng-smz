import { ChangeDetectorRef, Component, Input, ViewEncapsulation } from '@angular/core';

import { SmzCardsFlipCardDemoData } from '../../../demos/data/cards/flip-card-data';
import { ClickStopPropagationModule, FlipCardTemplate, NgxSmzServerImageModule, NgxSmzServerImageToBase64Module, SmzFlipCardContext } from '@ngx-smz/core';
import { SmzButtonComponent } from '@ngx-smz/ui-kit';

@Component({
  selector: 'app-back-card',
  standalone: true,
  imports: [NgxSmzServerImageModule, NgxSmzServerImageToBase64Module, SmzButtonComponent, ClickStopPropagationModule],
  host: { class: 'w-full h-full relative' },
  encapsulation: ViewEncapsulation.None,
  styles: [`
  .app-back-card {}
  `
  ],
  template: `
    <img
        serverImageToBase64
        [path]="data.backImage"
        [maximize]="false"
        [openMaximized]="false"
        [placeholder]="'assets/images/placeholder.jpeg'"
        [title]="'Título'"
        [useServerPath]="false"
        class="w-full h-full rounded-lg"
        draggable="false"
      >
    <div class="absolute inset-0 p-5 grid grid-nogutter items-end justify-center">
      <button smzButton clickStopPropagation type="button" label="Help" [rounded]="true" styleClass="p-button-help"></button>
      <button smzButton clickStopPropagation type="button" label="Log State" (click)="log()" [rounded]="true" styleClass="p-button-help"></button>
    </div>
  `,
})
export class BackCardComponent {
  @Input() public data: SmzCardsFlipCardDemoData;
  @Input() public context: SmzFlipCardContext;

  constructor(private cdr: ChangeDetectorRef) {

  }

  public log(): void {
    console.log('data:', this.data);
    console.log('state:', this.context);

    const context = this.context.getFlipContext(this.data);
    this.context.setFlipState(context, 'front');
  }
}