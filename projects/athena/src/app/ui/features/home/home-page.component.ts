
import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LayoutService } from '@ngx-smz/layout';

@Component({
  selector: 'app-home',
  imports: [
    RouterModule
  ],
  template: `
  <div class="absolute inset-0 grid grid-nogutter justify-center">
    <img class="col-8 md:col-6 lg:col-5 xl:col-4" [src]="layoutService.isDarkTheme() ? 'assets/layout/app/horizontal-dark.svg' : 'assets/layout/app/horizontal-light.svg'"/>
  </div>
`
})
export class HomePageComponent {
  public readonly layoutService = inject(LayoutService);

}