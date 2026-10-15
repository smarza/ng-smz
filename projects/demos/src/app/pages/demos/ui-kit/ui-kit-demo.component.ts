import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import {
  SmzBadgeComponent,
  SmzButtonComponent,
  SmzButtonSeverity,
  SmzButtonSize,
  SmzButtonVariant,
  SmzAutoCompleteComponent,
  SmzCheckboxComponent,
  SmzColorPickerComponent,
  SmzDatePickerComponent,
  SmzDialogComponent,
  SmzIconFieldComponent,
  SmzInputIconComponent,
  SmzInputMaskComponent,
  SmzInputNumberComponent,
  SmzListboxComponent,
  SmzMultiSelectComponent,
  SmzPasswordComponent,
  SmzSelectButtonComponent,
  SmzSelectComponent,
  SmzDrawerComponent,
  SmzUiMenuItem,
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
    SmzAutoCompleteComponent,
    SmzCheckboxComponent,
    SmzColorPickerComponent,
    SmzDatePickerComponent,
    SmzDialogComponent,
    SmzIconFieldComponent,
    SmzInputIconComponent,
    SmzInputMaskComponent,
    SmzInputNumberComponent,
    SmzListboxComponent,
    SmzMultiSelectComponent,
    SmzPasswordComponent,
    SmzSelectButtonComponent,
    SmzSelectComponent,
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
  public readonly menuItems: SmzUiMenuItem[] = [
    { label: 'Arquivo', items: [
      { label: 'Novo', icon: 'fa-solid fa-plus', command: () => this.toast('success', 'Novo item') },
      { label: 'Abrir', icon: 'fa-solid fa-folder-open', command: () => this.toast('info', 'Abrir') },
    ] },
    { separator: true },
    { label: 'Excluir', icon: 'fa-solid fa-trash', command: () => this.toast('error', 'Excluir') },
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
    country: [null as { id: string; name: string } | null],
    tags: [[] as Array<{ id: number; name: string }>],
    mode: ['a'],
    price: [1234.5],
    when: [null as Date | null],
    phone: [null as string | null],
    secret: [''],
    color: ['2563eb'],
    search: [''],
    fruit: [null as string | null],
  });

  public readonly countries = [{ id: 'BR', name: 'Brazil' }, { id: 'PT', name: 'Portugal' }, { id: 'US', name: 'United States' }, { id: 'AR', name: 'Argentina' }];
  public readonly tagOptions = [{ id: 1, name: 'Alpha' }, { id: 2, name: 'Beta' }, { id: 3, name: 'Gamma' }, { id: 4, name: 'Delta' }, { id: 5, name: 'Epsilon' }];
  public readonly modes = [{ label: 'Dia', value: 'a' }, { label: 'Semana', value: 'b' }, { label: 'Mes', value: 'c' }];
  public readonly allFruits = ['Apple', 'Apricot', 'Banana', 'Blueberry', 'Cherry', 'Grape'];
  public fruits: string[] = [];

  public searchFruits(query: string): void {
    this.fruits = this.allFruits.filter((fruit) => fruit.toLowerCase().includes(query.toLowerCase()));
  }

  public readonly snippet = '<button smzButton label="Excluir" icon="fa-solid fa-trash" severity="danger" variant="outlined"></button>';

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
