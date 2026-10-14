import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import {
  SmzBadgeComponent,
  SmzButtonComponent,
  SmzButtonSeverity,
  SmzButtonSize,
  SmzButtonVariant,
  SmzCheckboxComponent,
  SmzDividerComponent,
  SmzIconComponent,
  SmzInputTextDirective,
  SmzMessageComponent,
  SmzProgressBarComponent,
  SmzRadioButtonComponent,
  SmzRippleDirective,
  SmzSeverity,
  SmzSkeletonComponent,
  SmzTagComponent,
  SmzTextareaDirective,
  SmzToggleSwitchComponent,
  SmzTooltipDirective,
} from '@ngx-smz/ui-kit';
import { DemoCodeBlockComponent } from '../../../components/demo-code-block/demo-code-block.component';

@Component({
  selector: 'app-ui-kit-demo',
  imports: [
    JsonPipe,
    ReactiveFormsModule,
    SmzBadgeComponent,
    SmzButtonComponent,
    SmzCheckboxComponent,
    SmzDividerComponent,
    SmzIconComponent,
    SmzInputTextDirective,
    SmzMessageComponent,
    SmzProgressBarComponent,
    SmzRadioButtonComponent,
    SmzRippleDirective,
    SmzSkeletonComponent,
    SmzTagComponent,
    SmzTextareaDirective,
    SmzToggleSwitchComponent,
    SmzTooltipDirective,
    DemoCodeBlockComponent,
  ],
  templateUrl: './ui-kit-demo.component.html',
})
export class UiKitDemoComponent {
  private readonly formBuilder = inject(FormBuilder);

  public readonly severities: SmzButtonSeverity[] = ['primary', 'secondary', 'danger', 'success', 'warning'];
  public readonly tones: SmzSeverity[] = ['primary', 'secondary', 'success', 'warning', 'danger'];
  public readonly variants: SmzButtonVariant[] = ['solid', 'outlined', 'text'];
  public readonly sizes: SmzButtonSize[] = ['sm', 'md', 'lg'];

  public readonly darkMode = signal(false);
  public readonly loading = signal(false);
  public readonly progress = signal(40);

  public readonly form = this.formBuilder.group({
    name: ['Ana Lima'],
    notes: [''],
    active: [true],
    terms: [false],
    channels: [['email']],
    plan: ['pro'],
    notifications: [true],
  });

  public readonly snippet = '<button smzButton label="Excluir" icon="pi pi-trash" severity="danger" variant="outlined"></button>';

  public toggleDarkMode(): void {
    const next = !this.darkMode();
    this.darkMode.set(next);
    if (next) {
      document.documentElement.setAttribute('data-smz-mode', 'dark');
    }
    else {
      document.documentElement.removeAttribute('data-smz-mode');
    }
  }

  public simulateLoading(): void {
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 1500);
  }

  public advance(): void {
    this.progress.update((value) => (value >= 100 ? 0 : value + 20));
  }
}
