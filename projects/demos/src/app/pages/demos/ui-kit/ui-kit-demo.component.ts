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
  SmzDialogComponent,
  SmzDrawerComponent,
  SmzMenuItem,
  SmzMenuListComponent,
  SmzMessageService,
  SmzPopoverComponent,
  SmzTemplateDirective,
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
    SmzDialogComponent,
    SmzDividerComponent,
    SmzDrawerComponent,
    SmzMenuListComponent,
    SmzPopoverComponent,
    SmzTemplateDirective,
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

  private readonly messages = inject(SmzMessageService);

  public readonly dialogVisible = signal(false);
  public readonly drawerVisible = signal(false);
  public readonly menuItems: SmzMenuItem[] = [
    { label: 'Arquivo', items: [
      { label: 'Novo', icon: 'pi pi-plus', command: () => this.toast('success', 'Novo item') },
      { label: 'Abrir', icon: 'pi pi-folder-open', command: () => this.toast('info', 'Abrir') },
    ] },
    { separator: true },
    { label: 'Excluir', icon: 'pi pi-trash', command: () => this.toast('error', 'Excluir') },
    { label: 'Desabilitado', disabled: true },
  ];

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

  public toast(severity: string, summary: string): void {
    this.messages.add({ severity, summary, detail: 'Mensagem de exemplo do ui-toast.' });
  }

  public simulateLoading(): void {
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 1500);
  }

  public advance(): void {
    this.progress.update((value) => (value >= 100 ? 0 : value + 20));
  }
}
