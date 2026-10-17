
import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LayoutService } from '@ngx-smz/layout';

@Component({
  selector: 'app-home',
  imports: [
    RouterModule
  ],
  template: `
  <div class="absolute inset-0 flex flex-wrap justify-center">
    <img class="w-8/12 flex-none md:w-6/12 lg:w-5/12 xl:w-4/12" [src]="layoutService.isDarkTheme() ? 'assets/images/logos/horizontal-dark.svg' : 'assets/images/logos/horizontal-light.svg'"/>
  </div>
`
})
export class HomePageComponent {
  public readonly layoutService = inject(LayoutService);

}