import { Component, inject } from '@angular/core';
import { Store } from '@ngxs/store';
import { SMZ_UI_LAYOUT_CONFIG } from '@ngx-smz/layout';
import { SmzButtonComponent } from '@ngx-smz/ui-kit';

@Component({
    selector: 'app-home-page',
    imports: [SmzButtonComponent],
    template: `
        <h1>Home Page</h1>
        <div class="text-red-500">Red</div>
        <button smzButton type="button" label="Toggle Menu Visibility" (click)="toggleMenuVisibility()"></button>
    `
})
export class HomePageComponent {
  private readonly store = inject(Store);
    private readonly smzUILayoutConfig = inject(SMZ_UI_LAYOUT_CONFIG);

    toggleMenuVisibility() {
        this.smzUILayoutConfig.topbar.update((state) => ({ ...state, showMenuToggle: !state.showMenuToggle }));
        // const tenant = this.store.selectSnapshot(TenantsSelectors.currentTenant);
        // console.log(tenant);
    }

}