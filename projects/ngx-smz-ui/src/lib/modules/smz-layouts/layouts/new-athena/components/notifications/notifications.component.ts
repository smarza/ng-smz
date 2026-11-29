/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, HostBinding, Input, OnInit } from '@angular/core';
import { SmzNotification } from '../../../../core/models/notifications';

@Component({
  selector: '[smz-ui-new-athena-notifications]',
  host: { '(document:click)': 'collapse($event)' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./notifications.component.scss'],
  template: `
      <a class="notification clickable" (click)="toggle()">
        <!-- <span class="username">Notificações</span>
        <i class="profile-submenu-icon fa-solid fa-angle-down"></i> -->
        <i class="fa-solid fa-bell"></i><span class="topbar-badge">{{ items.length }}</span>
      </a>
      @if (isExpanded) {
        <ul class="topbar-menu topbar-notification-menu-top-adjust fadeInDown topbar-menu-visible" smz-ui-new-athena-notification-items [items]="items"></ul>
      }
      `,
  standalone: false
})
export class NewAthenaNotificationsComponent implements OnInit, AfterViewInit {
  @Input() public items: SmzNotification[] = [];
  public isExpanded = false;
  private isLoaded = false;
  constructor(private _eref: ElementRef) {}

  public ngOnInit(): void {}

  @HostBinding('class') public get themeClass() {
    return this.isExpanded ? 'active-menuitem' : '';
  }

  public ngAfterViewInit(): void {
    setTimeout(() => {
      this.isLoaded = true;
    }, 0);
  }

  public collapse(event: Event): void {
    if (this.isLoaded && !this._eref.nativeElement.contains(event.target)){
      this.isExpanded = false;
    }
  }

  public toggle(): void {
    this.isExpanded = !this.isExpanded;
  }
}
