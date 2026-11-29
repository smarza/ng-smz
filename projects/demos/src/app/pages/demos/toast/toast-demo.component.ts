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
  public readonly undoCount = signal(0);
  public readonly featuresSnippet = `// ação
messages.add({ severity: 'success', summary: 'Item arquivado', life: 8000, action: { label: 'Desfazer', callback: () => desfazer() } });

// carregamento que vira o resultado, no mesmo toast
const toast = messages.loading({ summary: 'Gerando Excel...' });
exportar().subscribe({ next: () => toast.success('Excel gerado com sucesso.'), error: () => toast.error('Falha ao gerar o Excel.') });

// por mensagem ou por container
messages.add({ severity: 'info', detail: 'Sem barra', showProgress: false, pauseOnHover: false });
<ui-toast position="bottom-right" [maxVisible]="3" [showProgress]="true" [lifeBySeverity]="{ error: 10000 }" />

// padrões globais
providers: [provideSmzToastDefaults({ maxVisible: 5, lifeBySeverity: { warn: 6000, error: 6000 } })]`;
  public readonly coreSnippet = `store.dispatch(new ToastActions.Warning('Mensagem', 'Título'));
store.dispatch(new ToastActions.Custom({ severity: 'error', summary: 'Falha', detail: 'Texto', sticky: true }));`;

  public kit(severity: string, extra: Partial<SmzToastMessage> = {}): void {
    this.messages.add({ severity, summary: `Toast ${severity}`, detail: `Mensagem de exemplo (${severity}).`, ...extra });
  }

  public atPosition(position: SmzToastPosition): void {
    this.position.set(position);
    this.messages.clear('demo-pos');
    this.messages.add({ key: 'demo-pos', severity: 'info', summary: `Posição ${position}`, detail: 'ui-toast com key própria.', life: 4000 });
  }

  public withAction(): void {
    this.messages.add({
      severity: 'success',
      summary: 'Item arquivado',
      detail: 'O registro foi movido para o arquivo.',
      life: 8000,
      action: { label: 'Desfazer', callback: () => this.undoCount.update((count) => count + 1) },
    });
  }

  public stack(): void {
    this.messages.addAll([
      { severity: 'success', summary: 'Salvo', detail: 'Alterações gravadas.' },
      { severity: 'info', summary: 'Sincronizando', detail: 'Os dados estão sendo atualizados.' },
      { severity: 'warn', summary: 'Atenção', detail: 'Há pedidos sem valor líquido.' },
      { severity: 'error', summary: 'Falha', detail: 'Não foi possível enviar o e-mail.' },
    ]);
  }

  public flood(): void {
    this.messages.addAll(Array.from({ length: 8 }, (_, index) => ({ severity: 'info', summary: `Mensagem ${index + 1} de 8`, detail: 'A pilha mostra no máximo 5; as demais entram quando abrir espaço.', life: 2500 })));
  }

  public repeat(): void {
    this.messages.add({ severity: 'warn', summary: 'Conexão instável', detail: 'Tentando reconectar...', life: 6000 });
  }

  public loading(fail: boolean = false): void {
    const toast = this.messages.loading({ summary: 'Gerando Excel...', detail: 'Isso pode levar alguns segundos.' });
    setTimeout(() => {
      if (fail) toast.error({ summary: 'Falha ao gerar o Excel', detail: 'Tente novamente em instantes.' });
      else toast.success({ summary: 'Excel gerado', detail: 'Excel gerado com sucesso.', life: 4000 });
    }, 1500);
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
