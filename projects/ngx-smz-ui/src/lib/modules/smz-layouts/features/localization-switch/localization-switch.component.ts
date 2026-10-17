import { ChangeDetectionStrategy, Component, inject, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GlobalInjector } from '../../../../common/services/global-injector';
import { Store } from '@ngxs/store';
import { FormsModule } from '@angular/forms';
import { SmzResponsiveComponent } from '../../../smz-responsive/smz-responsive.component';
import { showSwitchLocalizationDialog } from './show-localization-switch-dialog';
import { SmzUiLocale } from '../../../../state/database/ui-localization/ui-localization.state';
import { UiLocalizationDbSelectors } from '../../../../state/database/ui-localization/ui-localization.selectors';
import { UiLocalizationDbActions } from '../../../../state/database/ui-localization/ui-localization.actions';
import { SmzSelectComponent, SmzTemplateDirective } from '@ngx-smz/ui-kit';


@Component({
  selector: 'smz-localization-switch',
  imports: [CommonModule, SmzSelectComponent, FormsModule, SmzTemplateDirective, SmzResponsiveComponent],
  host: { class: 'h-full relative' },
  styles: [
    '.smz-localization-switch-small .p-inputtext { padding: 0.5rem 0.75rem !important; }'
  ],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.Default,
  template: `
  @if (showLocalizationSwitch) {
    <smz-responsive class="flex-1 basis-0 flex flex-wrap w-full items-center justify-start p-2">
      <!-- LANDSCAPE -->
      <ng-template smzTemplate="landscape">
        <div  class="h-full flex flex-wrap items-center justify-center">
          <ui-select appendTo="body" [options]="locales$ | async" styleClass="smz-tenant-switch-small" optionLabel="alias" dataKey="name" [(ngModel)]="selected" (changed)="onSelectorChange($event.value)">
            <ng-template smzTemplate="selectedItem">
              @if (selected) {
                <div class="flex align-items-center gap-2">
                  <img src="https://primefaces.org/cdn/primeng/images/demo/flag/flag_placeholder.png" [class]="'flag flag-' + selected.country.toLowerCase()" style="width: 18px"/>
                  <div>{{ selected.name }}</div>
                </div>
              }
            </ng-template>
            <ng-template let-locale smzTemplate="item">
              <div class="flex align-items-center gap-2">
                <img src="https://primefaces.org/cdn/primeng/images/demo/flag/flag_placeholder.png" [class]="'flag flag-' + locale.country.toLowerCase()" style="width: 18px"/>
                <div>{{ locale.name }}</div>
              </div>
            </ng-template>
          </ui-select>
        </div>
      </ng-template>
      <!-- PORTRAIT -->
      <ng-template smzTemplate="portrait">
        <i class="fa-solid fa-repeat cursor-pointer text-2xl text-text-color switch-tenant" (click)="showSwitchDialog()">
        </i>
      </ng-template>
    </smz-responsive>
  }
  `
})
export class SmzLocalizationSwitchComponent implements OnInit {
  public showLocalizationSwitch = GlobalInjector.config.rbkUtils.uiLocalization.allowLocalizationSwitching;
  public selected: SmzUiLocale;
  public locales$ = inject(Store).select(UiLocalizationDbSelectors.locales);

  public ngOnInit(): void {
    this.updateSelectionWithCurrent();
  }

  constructor(private store: Store) {}
  public onSelectorChange(locale: SmzUiLocale): void {

    this.store.dispatch(new UiLocalizationDbActions.SetCurrent(locale.code));

    setTimeout(() => this.updateSelectionWithCurrent(), 0);
  }

  private updateSelectionWithCurrent(): void {
    this.selected = this.store.selectSnapshot(UiLocalizationDbSelectors.current);
  }

  public showSwitchDialog(): void {
    showSwitchLocalizationDialog();
  }

}