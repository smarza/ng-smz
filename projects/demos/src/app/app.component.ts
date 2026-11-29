import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BoilerplateService, NgxSmzDockModule } from '@ngx-smz/core';
import { SmzToastContainerComponent } from '@ngx-smz/ui-kit';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgxSmzDockModule, SmzToastContainerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  constructor() {
    inject(BoilerplateService).init(() => undefined);
  }
}
