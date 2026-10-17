/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { AfterViewInit, ChangeDetectionStrategy, Component, ContentChildren, ElementRef, HostBinding, inject, Input, OnInit, QueryList } from '@angular/core';
import { Store } from '@ngxs/store';
import { AuthenticationSelectors } from '../../../../../../state/global/authentication/authentication.selectors';
import { GlobalInjector } from '../../../../../../common/services/global-injector';
import { SmzTemplateDirective, SmzUiMenuItem } from '@ngx-smz/ui-kit';

@Component({
  selector: '[smz-ui-new-athena-profile-menu]',
  host: { '(document:click)': 'collapse($event)' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
      <!-- <ng-content></ng-content> -->
      <a class="profile clickable flex flex-wrap items-center justify-end m-0 p-0 flex-nowrap gap-2" [ngClass]="{ 'profile-with-icon': !uiConfig.layouts.useAvatar }" (click)="toggle()">
        @if (userData$ | async; as userdata) {
          <span class="username">{{ uiConfig.layouts.profileMessage }}{{ userdata[uiConfig.layouts.usernameProperty] }}</span>
          @if (uiConfig.layouts.useAvatar && userdata[uiConfig.layouts.avatarProperty]) {
            <img
              [src]="(userdata[uiConfig.layouts.avatarProperty] ) | safeUrl"
              class="profile-image"
              (error)="handleMissingImage($event, userdata[uiConfig.layouts.usernameProperty], userdata[uiConfig.layouts.avatarProperty])"
              >
          }
          @if (!uiConfig.layouts.useAvatar || (uiConfig.layouts.useAvatar && !userdata[uiConfig.layouts.avatarProperty])) {
            <i class="fa-solid fa-circle-user profile-icon profile-icon-menu"></i>
          }
          <i class="profile-submenu-icon fa-solid fa-angle-down"></i>
        } @else {
          <i class="fa-solid fa-circle-user profile-icon profile-icon-menu"></i>
          <i class="profile-submenu-icon fa-solid fa-angle-down"></i>
        }

      </a>
      @if (isExpanded) {
        <ul class="topbar-menu fadeInDown topbar-menu-visible" smz-ui-new-athena-profile-menu-items [items]="profile" (collapse)="isExpanded = false"></ul>
      }
      `,
  standalone: false
})
export class NewAthenaProfileMenuComponent implements OnInit, AfterViewInit {
  @ContentChildren(SmzTemplateDirective) templates: QueryList<SmzTemplateDirective>;
  @Input() public profile: SmzUiMenuItem[] = [];
  public userData$ = inject(Store).select(AuthenticationSelectors.userdata);
  public items: SmzUiMenuItem[] = [];
  public isExpanded = false;
  private isLoaded = false;
  public uiConfig = GlobalInjector.config;

  constructor(private _eref: ElementRef, private store: Store) {}

  public ngOnInit(): void {
  }

  @HostBinding('class') public get themeClass() {
    return this.isExpanded ? 'active-menuitem' : '';
  }

  public ngAfterViewInit(): void {
    setTimeout(() => {
      this.isLoaded = true;
    }, 0);
  }

  public collapse(event: any): void {
    if (this.isLoaded && !this._eref.nativeElement.contains(event.target)){
      this.isExpanded = false;
    }
  }

  public toggle(): void {
    this.isExpanded = !this.isExpanded;
  }

  public handleMissingImage(event: Event, user: string, notfound: string) {
    console.warn(`Avatar not found on (${notfound}) for user: ${user}`);
    (event.target as HTMLImageElement).src = GlobalInjector.config.rbkUtils.authorization.users.avatarPlaceholderPath;
  }

}
