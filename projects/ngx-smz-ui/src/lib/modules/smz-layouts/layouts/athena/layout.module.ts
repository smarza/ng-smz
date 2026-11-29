import { CommonModule } from '@angular/common';
import { ModuleWithProviders, NgModule } from '@angular/core';
import { AthenaLayoutComponent } from './layout.component';
import { OutletModule } from '../../features/outlet/outlet.module';
import { SmzAthenaTopbarModule } from './components/topbar/topbar.module';
import { SmzAthenaFooterModule } from './components/footer/footer.module';
import { NgxsModule } from '@ngxs/store';
import { UiAthenaState } from './state/ui-layout.state';
import { AthenaAssistanceModule } from './components/assistance/assistance.module';
import { AthenaLayout } from './layout.config';
import { mergeClone } from '../../../../common/utils/deep-merge';
import { defaultAthenaConfig } from './default.config';
import { SmzAthenaHorizontalMenuModule } from './components/horizontal-menu/horizontal-menu.module';
import { SmzTemplateDirective } from '@ngx-smz/ui-kit';

export const ngxsModuleForFeatureUiAthenaLayoutState = NgxsModule.forFeature([UiAthenaState]);

/** @deprecated Layout legado, fora do contrato de tema do Design System (ADR 0001). Use a casca do `@ngx-smz/layout` (`<app-layout>`). Sai na 22.0. */
@NgModule({
  declarations: [AthenaLayoutComponent],
  imports: [
    CommonModule,
    SmzTemplateDirective,
    OutletModule,
    SmzAthenaTopbarModule,
    SmzAthenaFooterModule,
    AthenaAssistanceModule,
    SmzAthenaHorizontalMenuModule,
    ngxsModuleForFeatureUiAthenaLayoutState
  ],
  exports: [
    AthenaLayoutComponent,
    SmzTemplateDirective
  ]
})
export class AthenaLayoutModule {
  public static forRoot(configuration: AthenaLayout): ModuleWithProviders<AthenaLayoutModule> {
    return {
      ngModule: AthenaLayoutModule,
      providers: [
        {
          provide: AthenaLayout,
          useValue: mergeClone(defaultAthenaConfig, configuration)
        }
      ]
    };
  }
}

