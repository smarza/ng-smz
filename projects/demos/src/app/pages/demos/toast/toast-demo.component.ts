import { Component, inject, signal } from '@angular/core';
import { Store } from '@ngxs/store';
import { ToastActions, ToastService } from '@ngx-smz/core';
import { SmzButtonComponent, SmzMessageService, SmzToastContainerComponent, SmzToastMessage, SmzToastPosition } from '@ngx-smz/ui-kit';
import { DemoCodeBlockComponent } from '../../../components/demo-code-block/demo-code-block.component';

const KIT_SEVERITIES = ['success', 'info', 'warn', 'error', 'secondary', 'contrast'] as const;
const POSITIONS: SmzToastPosition[] = ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right', 'center'];

@Component({
  selector: 'app-toast-demo',
  standalone: true,
  imports: [SmzButtonComponent, SmzToastContainerComponent, DemoCodeBlockComponent],
  templateUrl: './toast-demo.component.html',
})
export class ToastDemoComponent {
  private readonly messages = inject(SmzMessageService);
  private readonly store = inject(Store);
  private readonly toastService = inject(ToastService);

  public readonly severities = KIT_SEVERITIES;
  public readonly positions = POSITIONS;
  public readonly position = signal<SmzToastPosition>('bottom-right');
  public readonly styleDemo = { width: '24rem' };
  public readonly kitSnippet = `<ui-toast position="top-right" />

messages.add({ severity: 'warn', summary: 'Atenção', detail: 'Texto', icon: 'fa-solid fa-triangle-exclamation', life: 5000 });`;
  public readonly coreSnippet = `store.dispatch(new ToastActions.Warning('Mensagem', 'Título'));
store.dispatch(new ToastActions.Custom({ severity: 'error', summary: 'Falha', detail: 'Texto', sticky: true }));`;

  public kit(severity: string, extra: Partial<SmzToastMessage> = {}): void {
    this.messages.add({ severity, summary: `Toast ${severity}`, detail: `Mensagem de exemplo (${severity}).`, ...extra });
  }

  public atPosition(position: SmzToastPosition): void {
    this.position.set(position);
    this.messages.add({ key: 'demo-pos', severity: 'info', summary: `Posição ${position}`, detail: 'ui-toast com key própria.', life: 4000 });
  }

  public clearAll(): void {
    this.messages.clear();
  }

  public core(type: 'success' | 'info' | 'warning' | 'error'): void {
    const detail = `Mensagem via ToastActions.${type} (${Date.now()})`;
    const actions = {
      success: new ToastActions.Success(detail, 'Sucesso'),
      info: new ToastActions.Info(detail, 'Informação'),
      warning: new ToastActions.Warning(detail, 'Alerta'),
      error: new ToastActions.Error(detail, 'Erro'),
    };
    this.store.dispatch(actions[type]);
  }

  public coreCustom(): void {
    this.store.dispatch(new ToastActions.Custom({
      severity: 'warn',
      summary: 'Alerta',
      detail: `Não é possível gerar relatório de comissões se algum pedido possui pagamentos sem informação do valor líquido. Pedidos com problema: PV-006767 (${Date.now()})`,
      life: 8000,
    }));
  }

  public service(): void {
    this.toastService.add({ severity: 'success', summary: 'ToastService', detail: `Mensagem via ToastService.add (${Date.now()})`, life: 4000 });
  }
}
