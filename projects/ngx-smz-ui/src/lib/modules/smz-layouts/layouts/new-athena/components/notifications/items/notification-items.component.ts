/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type, @angular-eslint/no-output-on-prefix */
import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { SmzNotification } from '../../../../../core/models/notifications';

@Component({
  selector: '[smz-ui-new-athena-notification-items]',
  host: { '(document:click)': 'collapse($event)' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./notification-items.component.scss'],
  template: `
    @for (item of items; track item; let index = $index) {
      <li role="menuitem">
        <a menuItemAction class="grid grid-nogutter items-center justify-start" style="display: flex;" [item]="item" [parent]="null" [breadcrumbs]="false" [tabindex]="index">
          @if (item.icon != null) {
            <i class="fa-solid mr-3" [ngClass]="item.icon"></i>
          }
          <div class="notification-item">
            <div class="notification-summary">{{ item.summary }}</div>
            <div class="notification-detail" [innerHtml]="item.details"></div>
          </div>
        </a>
      </li>
    }
    `,
  standalone: false
})
export class NewAthenaNotificationItemsComponent implements OnInit, AfterViewInit {
  @Input() public items: SmzNotification[];
  @Output() public onClose: EventEmitter<void> = new EventEmitter<void>();
  private isLoaded = false;
  constructor(private _eref: ElementRef) {}

  public ngOnInit(): void {
  }

  public ngAfterViewInit(): void {
    setTimeout(() => {
      this.isLoaded = true;
    }, 0);
  }

  public collapse(event): void {
    if (this.isLoaded && !this._eref.nativeElement.contains(event.target)){
      this.onClose.emit();
    }
  }

}
