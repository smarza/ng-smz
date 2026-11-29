/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type, @angular-eslint/no-output-on-prefix */
import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

@Component({
  selector: '[smz-ui-hephaestus-profile-menu-items]',
  host: { '(document:click)': 'collapse($event)' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (item of items | isVisible; track item; let index = $index) {
      <li>
        <a menuItemAction [item]="item" [parent]="null" [breadcrumbs]="false" [tabindex]="index">
          @if (item.icon != null) {
            <i class="fa-solid" [ngClass]="item.icon"></i>
          }
          <span>{{ item.label }}</span>
        </a>
      </li>
    }
    `,
  standalone: false
})
export class HephaestusProfileMenuItemsComponent implements OnInit, AfterViewInit {

  @Input() public items: SmzUiMenuItem[];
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
