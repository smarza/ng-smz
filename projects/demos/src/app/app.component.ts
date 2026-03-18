import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgxSmzDockModule } from '@ngx-smz/core';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgxSmzDockModule, ToastModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {}
