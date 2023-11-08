import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { UtilsComponent } from '@ng-smz/utils';
import { TemplatesComponent } from '@ng-smz/templates';
import { ComponentsComponent } from '@ng-smz/components';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, UtilsComponent, TemplatesComponent, ComponentsComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'demo';
}
