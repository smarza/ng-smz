import { NgFor } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SmzDialogBuilder, SmzDialogsService } from '@ngx-smz/core';
import { DelayedValidComponent } from '../dialog/delayed-valid.component';
import {
  SMZ_TREE_TABLE,
  SmzButtonComponent,
  SmzCardComponent,
  SmzConfirmationService,
  SmzDatePickerComponent,
  SmzDialogComponent,
  SmzDrawerComponent,
  SmzFileUploadComponent,
  SmzFloatLabelComponent,
  SmzInputMaskComponent,
  SmzMultiSelectComponent,
  SmzInputTextDirective,
  SmzPanelComponent,
  SmzProgressSpinnerComponent,
  SmzSelectComponent,
  SmzSplitterComponent,
  SmzSplitterPanelComponent,
  SmzUiTimelineComponent,
  SmzUiTreeNode,
} from '@ngx-smz/ui-kit';

@Component({
  selector: 'app-ui-kit-extras-demo',
  standalone: true,
  imports: [
    NgFor,
    FormsModule,
    SmzButtonComponent,
    SmzCardComponent,
    SmzDatePickerComponent,
    SmzDialogComponent,
    SmzDrawerComponent,
    SmzFileUploadComponent,
    SmzFloatLabelComponent,
    SmzInputMaskComponent,
    SmzMultiSelectComponent,
    SmzInputTextDirective,
    SmzPanelComponent,
    SmzProgressSpinnerComponent,
    SmzSelectComponent,
    SmzSplitterComponent,
    SmzSplitterPanelComponent,
    SmzUiTimelineComponent,
    ...SMZ_TREE_TABLE,
  ],
  template: `
    <h1 class="demos-page-title">UI Kit — componentes extras</h1>
    <p class="demos-page-lead">Card, panel, float-label, splitter, spinner, tree-table, confirmação e upload.</p>

    <section id="card" class="mb-8">
      <h2>Card</h2>
      <ui-card header="Título do card" subheader="Subtítulo" class="max-w-md">
        Conteúdo do card com texto de exemplo.
        <ng-template smzTemplate="footer"><button smzButton label="Ação" size="sm"></button></ng-template>
      </ui-card>
    </section>

    <section id="panel" class="mb-8">
      <h2>Panel</h2>
      <ui-panel header="Filtros (recolhível)" [toggleable]="true" class="max-w-xl">Conteúdo do painel.</ui-panel>
    </section>

    <section id="panel-header" class="mb-8">
      <h2>Panel com toggler no cabeçalho</h2>
      <ui-panel data-testid="panel-header" header="Pedidos concluídos" [toggleable]="true" [collapsed]="true" toggler="header" class="max-w-xl"
        (beforeToggle)="toggleLog.set(toggleLog() + 'b')" (afterToggle)="toggleLog.set(toggleLog() + 'a')">
        <ng-template smzTemplate="icons"><button type="button" data-testid="panel-extra" class="rounded border px-2 text-sm" (click)="extraClicks.set(extraClicks() + 1)">extra</button></ng-template>
        Conteúdo do painel.
      </ui-panel>
      <p class="text-sm" data-testid="panel-log">{{ toggleLog() }}|{{ extraClicks() }}</p>
      <ui-panel data-testid="panel-icon" header="Só pelo ícone" [toggleable]="true" [collapsed]="true" class="mt-3 max-w-xl">Conteúdo do painel (ícone).</ui-panel>
    </section>

    <section id="float-label" class="mb-8">
      <h2>Float label</h2>
      <div class="flex flex-wrap gap-8 pt-6">
        <ui-float-label variant="over"><input smzInputText id="fl-over" class="w-56" [(ngModel)]="name" /><label for="fl-over">over</label></ui-float-label>
        <ui-float-label variant="in"><input smzInputText id="fl-in" class="w-56" [(ngModel)]="name" /><label for="fl-in">in</label></ui-float-label>
        <ui-float-label variant="on"><input smzInputText id="fl-on" class="w-56" [(ngModel)]="name" /><label for="fl-on">on</label></ui-float-label>
        <ui-float-label variant="on"><ui-select [options]="cities" optionLabel="name" optionValue="id" [(ngModel)]="city" class="w-56" /><label>Cidade</label></ui-float-label>
      </div>
    </section>

    <section id="splitter" class="mb-8">
      <h2>Splitter</h2>
      <div class="h-48">
        <ui-splitter [panelSizes]="[30, 70]" [minSizes]="[10, 20]">
          <ui-splitter-panel><div class="p-3">Painel A</div></ui-splitter-panel>
          <ui-splitter-panel><div class="p-3">Painel B (arraste a divisória)</div></ui-splitter-panel>
        </ui-splitter>
      </div>
    </section>

    <section id="spinner" class="mb-8">
      <h2>Progress spinner</h2>
      <ui-progress-spinner class="h-12 w-12" />
    </section>

    <section id="tree-table" class="mb-8">
      <h2>Tree table</h2>
      <input smzInputText class="mb-2 w-64" placeholder="Filtro global" data-testid="tt-filter" (input)="tt.filterGlobal($any($event.target).value)" />
      <ui-tree-table #tt [value]="nodes" [columns]="cols" selectionMode="checkbox" [(selection)]="selection" [globalFilterFields]="['name', 'type']" sortField="name" [sortOrder]="-1">
        <ng-template smzTemplate="colgroup"><colgroup><col style="width: 3rem" /><col style="width: 20rem" /><col style="width: 8rem" /><col /></colgroup></ng-template>
        <ng-template smzTemplate="header" let-columns>
          <tr>
            <th class="w-10"><ui-tree-table-header-checkbox /></th>
            <th [smzTtSortableColumn]="'name'">Nome <ui-tree-table-sort-icon field="name" /></th>
            <th>Tamanho</th>
            <th>Tipo</th>
          </tr>
        </ng-template>
        <ng-template smzTemplate="body" let-rowNode let-rowData="rowData">
          <tr [smzTtRow]="rowNode">
            <td><ui-tree-table-checkbox [value]="rowNode" /></td>
            <td><ui-tree-table-toggler [rowNode]="rowNode" />{{ rowData.name }}</td>
            <td>{{ rowData.size }}</td>
            <td>{{ rowData.type }}</td>
          </tr>
        </ng-template>
      </ui-tree-table>
      <p class="mt-2 text-sm">Selecionados: {{ selection?.length ?? 0 }}</p>
    </section>

    <section id="dialog" class="mb-8">
      <h2>Dialog (arrastar, redimensionar, maximizar, posição)</h2>
      <button smzButton label="Abrir dialog" (click)="dialogVisible.set(true)"></button>
      <ui-dialog header="Dialog avançado" [(visible)]="dialogVisible" [draggable]="true" [resizable]="true" [maximizable]="true" position="right" [style]="{ width: '24rem' }">
        Arraste pelo cabeçalho, redimensione pelo canto e maximize pelo botão.
      </ui-dialog>
    </section>

    <section id="date-picker" class="mb-8">
      <h2>Date picker com valor ISO/string/timestamp</h2>
      <div class="flex flex-wrap gap-4">
        <ui-date-picker data-testid="dp-iso" [ngModel]="'1990-05-17T00:00:00'" />
        <ui-date-picker data-testid="dp-timestamp" [ngModel]="timestamp" />
        <ui-date-picker data-testid="dp-invalid" [ngModel]="'nao-e-data'" />
      </div>
    </section>

    <section id="input-mask" class="mb-8">
      <h2>Input mask (máscara fixa + unmask)</h2>
      <div class="flex flex-wrap gap-6">
        <label class="flex flex-col gap-1 text-sm">CPF
          <ui-input-mask data-testid="mask-cpf" mask="999.999.999-99" [unmask]="true" [(ngModel)]="cpf" />
          <span data-testid="mask-cpf-model">{{ cpf }}</span>
        </label>
        <label class="flex flex-col gap-1 text-sm">CNPJ
          <ui-input-mask data-testid="mask-cnpj" mask="99.999.999/9999-99" [unmask]="true" [(ngModel)]="cnpj" />
          <span data-testid="mask-cnpj-model">{{ cnpj }}</span>
        </label>
        <label class="flex flex-col gap-1 text-sm">Valor numérico no modelo
          <ui-input-mask data-testid="mask-number" mask="9?9999999999" slotChar="" [autoClear]="false" characterPattern="([0-9])" [ngModel]="numericValue" />
          <ui-input-mask data-testid="mask-zero" mask="9?9999999999" slotChar="" [autoClear]="false" characterPattern="([0-9])" [ngModel]="0" />
        </label>
        <label class="flex flex-col gap-1 text-sm">Com máscara no modelo
          <ui-input-mask data-testid="mask-keep" mask="999.999.999-99" [(ngModel)]="kept" />
          <span data-testid="mask-keep-model">{{ kept }}</span>
        </label>
      </div>
    </section>

    <section id="select-templates" class="mb-8">
      <h2>Select com templates (item / selectedItem / selectedItems)</h2>
      <div class="flex flex-wrap gap-6">
        <ui-select data-testid="sel-address" class="w-96" [options]="addresses" optionLabel="street" [(ngModel)]="address">
          <ng-template smzTemplate="selectedItem" let-item><span data-testid="sel-address-selected">{{ item.street }}, {{ item.complement }}, <b>{{ item.district }}</b> - {{ item.city }}</span></ng-template>
          <ng-template smzTemplate="item" let-item><span class="sel-address-item">{{ item.street }} <small>({{ item.city }})</small></span></ng-template>
        </ui-select>
        <ui-select data-testid="sel-plain" class="w-96" [options]="addresses" optionLabel="street" [(ngModel)]="address2" />
        <ui-multi-select data-testid="msel-address" class="w-96" [options]="addresses" optionLabel="street" dataKey="street" [(ngModel)]="addressList">
          <ng-template smzTemplate="selectedItems" let-values><span data-testid="msel-address-selected">{{ values.length }} endereço(s): {{ values[0].district }}</span></ng-template>
        </ui-multi-select>
      </div>
    </section>

    <section id="timeline-horizontal" class="mb-8">
      <h2>Timeline horizontal alternate</h2>
      <ui-timeline data-testid="timeline-h" [value]="statuses" layout="horizontal" align="alternate">
        <ng-template smzTemplate="marker"><span class="tl-marker block h-4 w-4 rounded-full border-2 border-ui-primary bg-ui-surface-1"></span></ng-template>
        <ng-template smzTemplate="content" let-status><span class="tl-content text-sm">{{ status }}</span></ng-template>
      </ui-timeline>
    </section>

    <section id="drawer-dialogs" class="mb-8">
      <h2>Dialog do core sobre ui-drawer</h2>
      <button smzButton label="Abrir drawer modal" data-testid="drawer-modal-open" (click)="drawerModal.set(true)"></button>
      <button smzButton label="Abrir drawer não modal" data-testid="drawer-free-open" class="ml-2" (click)="drawerFree.set(true)"></button>
      <ui-drawer data-testid="drawer-modal" header="Drawer" position="left" [modal]="true" [(visible)]="drawerModal">
        <div class="flex flex-col gap-2">
          <button smzButton label="Dialog form" data-testid="drawer-open-form" (click)="openOverDrawer('form')"></button>
          <button smzButton label="Dialog mensagem" data-testid="drawer-open-message" (click)="openOverDrawer('message')"></button>
          <button smzButton label="Dialog componente" data-testid="drawer-open-component" (click)="openOverDrawer('component')"></button>
        </div>
      </ui-drawer>
      <ui-drawer data-testid="drawer-free" header="Drawer livre" position="right" [modal]="false" [(visible)]="drawerFree">
        <button smzButton label="Dialog mensagem" data-testid="drawer-free-open-message" (click)="openOverDrawer('message')"></button>
      </ui-drawer>
    </section>

    <section id="dialog-header" class="mb-8">
      <h2>Dialog com template de header</h2>
      <button smzButton label="Header + ações" data-testid="dlg-hdr-open" (click)="hdrVisible.set(true)"></button>
      <button smzButton label="headerFull" class="ml-2" data-testid="dlg-hdr-full-open" (click)="hdrFullVisible.set(true)"></button>
      <ui-dialog data-testid="dlg-hdr" header="Anexos" [(visible)]="hdrVisible" [modal]="false" [draggable]="true" [maximizable]="true" [closable]="true" [style]="{ width: '30rem' }">
        <ng-template smzTemplate="header"><button type="button" data-testid="dlg-hdr-dock" class="rounded border px-2 text-sm" (click)="dockClicks.set(dockClicks() + 1)">dock</button></ng-template>
        Conteúdo do dialog.
      </ui-dialog>
      <ui-dialog data-testid="dlg-hdr-full" [(visible)]="hdrFullVisible" [maximizable]="true" [closable]="true" [style]="{ width: '30rem' }">
        <ng-template smzTemplate="headerFull"><span data-testid="dlg-hdr-full-content">Cabeçalho próprio</span></ng-template>
        Conteúdo.
      </ui-dialog>
      <p class="text-sm" data-testid="dlg-hdr-dock-count">{{ dockClicks() }}</p>
    </section>

    <section id="dialog-percent" class="mb-8">
      <h2>Dialog com largura em %</h2>
      <div class="flex gap-2">
        @for (pct of ['40%', '60%', '80%']; track pct) {
          <button smzButton [label]="pct" [attr.data-testid]="'dlg-pct-' + pct.replace('%', '')" (click)="openPct(pct)"></button>
        }
        <button smzButton label="Serviço 50%" data-testid="dlg-service-50" (click)="confirmWide()"></button>
      </div>
      <ui-dialog data-testid="dlg-pct" header="Largura em %" [(visible)]="pctVisible" [style]="{ width: pctWidth() }" [maximizable]="true">Conteúdo.</ui-dialog>
    </section>

    <section id="tree-table-row-click" class="mb-8">
      <h2>Tree table: expandir ao clicar na linha</h2>
      <ui-tree-table data-testid="tt-row" [value]="rowNodes" [columns]="cols" selectionMode="checkbox" [(selection)]="rowSelection" [expandOnRowClick]="true" (nodeExpand)="ttLog.set(ttLog() + 'e')" (nodeCollapse)="ttLog.set(ttLog() + 'c')">
        <ng-template smzTemplate="header"><tr><th class="w-10"></th><th>Nome</th><th>Ações</th></tr></ng-template>
        <ng-template smzTemplate="body" let-rowNode let-rowData="rowData">
          <tr [smzTtRow]="rowNode" [attr.data-testid]="'tt-row-' + rowNode.node.key">
            <td><ui-tree-table-checkbox [value]="rowNode" /></td>
            <td><ui-tree-table-toggler [rowNode]="rowNode" />{{ rowData.name }}</td>
            <td>
              <button type="button" class="rounded border px-2 text-sm" [attr.data-testid]="'tt-row-btn-' + rowNode.node.key" (click)="ttActions.set(ttActions() + 1)">ação</button>
              <a href="#tt-row-click" class="ml-2 text-sm underline" [attr.data-testid]="'tt-row-link-' + rowNode.node.key" (click)="$event.preventDefault(); ttActions.set(ttActions() + 1)">link</a>
            </td>
          </tr>
        </ng-template>
      </ui-tree-table>
      <p class="text-sm" data-testid="tt-row-log">{{ ttLog() }}|{{ ttActions() }}</p>
      <div class="mt-3 flex items-center gap-4" data-testid="tt-sizes">
        @for (size of ['sm', 'md', 'lg']; track size) {
          <ui-tree-table [value]="rowNodes" [columns]="cols">
            <ng-template smzTemplate="header"><tr><th>{{ size }}</th></tr></ng-template>
            <ng-template smzTemplate="body" let-rowNode><tr [smzTtRow]="rowNode"><td><ui-tree-table-toggler [rowNode]="rowNode" [size]="$any(size)" /></td></tr></ng-template>
          </ui-tree-table>
        }
      </div>
    </section>

    <section id="confirm" class="mb-8">
      <h2>Confirmação</h2>
      <button smzButton severity="danger" label="Excluir…" (click)="confirm()"></button>
      <span class="ml-3">{{ confirmResult() }}</span>
    </section>

    <section id="file-upload" class="mb-8">
      <h2>File upload</h2>
      <ui-file-upload class="max-w-md" accept="image/*,.pdf" [multiple]="true" [maxFileSize]="2000000" />
    </section>
  `,
})
export class UiKitExtrasDemoComponent {
  private readonly confirmation = inject(SmzConfirmationService);
  private readonly dialogs = inject(SmzDialogsService);

  protected readonly drawerModal = signal(false);
  protected readonly drawerFree = signal(false);

  protected openOverDrawer(kind: 'form' | 'message' | 'component'): void {
    const builder = new SmzDialogBuilder<void>().withDialogTestId(`over-drawer-${kind}`).setTitle(`Dialog ${kind} sobre o drawer`).closeOnEscape();
    if (kind === 'form') {
      void builder.form().group().text('a', 'A').group.form.dialog.buttons().confirm().buttons.dialog;
    }
    else if (kind === 'message') {
      builder.message(['Mensagem sobre o drawer']);
    }
    else {
      void builder.component(DelayedValidComponent).dialog.buttons().custom('OK').withTestId('ok').closeDialog().buttons.dialog;
    }
    this.dialogs.open(builder.build());
  }

  protected name = '';
  protected city: string | null = null;
  protected readonly cities = [{ id: 'sp', name: 'São Paulo' }, { id: 'rj', name: 'Rio de Janeiro' }];
  protected readonly confirmResult = signal('');
  protected readonly dialogVisible = signal(false);
  protected readonly statuses = ['Aguardando Confirmação de Valores', 'Em Conferência de Valores', 'Em Revisão', 'Aguardando Conferência de Fatura', 'Em Conferência de Fatura', 'Finalizada'];
  protected readonly pctVisible = signal(false);
  protected readonly hdrVisible = signal(false);
  protected readonly hdrFullVisible = signal(false);
  protected readonly dockClicks = signal(0);
  protected readonly pctWidth = signal('40%');
  protected openPct(width: string): void {
    this.pctWidth.set(width);
    this.pctVisible.set(true);
  }
  protected confirmWide(): void {
    this.confirmation.confirm({ message: 'Dialog de serviço com largura em %.', width: '50%' });
  }
  protected readonly toggleLog = signal('');
  protected readonly extraClicks = signal(0);
  protected readonly addresses = [
    { street: 'Rua Moura Brasil', complement: 'ap 401', district: 'Laranjeiras', city: 'Rio de Janeiro' },
    { street: 'Av. Paulista', complement: 'cj 12', district: 'Bela Vista', city: 'São Paulo' },
  ];
  protected address: unknown = null;
  protected address2: unknown = null;
  protected addressList: unknown[] = [];
  protected numericValue: number | null = 10;
  protected cpf: string | null = null;
  protected cnpj: string | null = null;
  protected kept: string | null = null;
  protected readonly timestamp = new Date(2001, 8, 9).getTime();

  protected readonly cols = [{ field: 'name' }, { field: 'size' }, { field: 'type' }];
  protected selection: SmzUiTreeNode[] = [];
  protected rowSelection: SmzUiTreeNode[] = [];
  protected readonly ttLog = signal('');
  protected readonly ttActions = signal(0);
  protected readonly rowNodes: SmzUiTreeNode[] = [
    { key: 'p1', data: { name: 'Pasta 1' }, children: [{ key: 'f1', data: { name: 'Arquivo 1' } }, { key: 'f2', data: { name: 'Arquivo 2' } }] },
    { key: 'leaf', data: { name: 'Sem filhos' } },
  ];
  protected readonly nodes: SmzUiTreeNode[] = [
    {
      key: '0', expanded: true, data: { name: 'Documentos', size: '75kb', type: 'Pasta' },
      children: [
        {
          key: '0-0',
          data: { name: 'Trabalho', size: '55kb', type: 'Pasta' },
          children: [
            { key: '0-0-0', data: { name: 'Expenses.doc', size: '30kb', type: 'Documento' } },
            { key: '0-0-1', data: { name: 'Resume.doc', size: '25kb', type: 'Documento' } }
          ]
        },
        { key: '0-1', data: { name: 'Home', size: '20kb', type: 'Pasta' }, children: [{ key: '0-1-0', data: { name: 'Invoices.txt', size: '20kb', type: 'Texto' } }] },
      ],
    },
    { key: '1', data: { name: 'Imagens', size: '150kb', type: 'Pasta' }, children: [{ key: '1-0', data: { name: 'foto.png', size: '150kb', type: 'Imagem' } }] },
  ];

  protected confirm(): void {
    this.confirmation.confirm({
      header: 'Confirmação',
      message: 'Deseja realmente excluir o registro?',
      icon: 'fa-solid fa-triangle-exclamation',
      acceptLabel: 'Excluir',
      rejectLabel: 'Cancelar',
      acceptSeverity: 'danger',
      accept: () => this.confirmResult.set('Aceito'),
      reject: () => this.confirmResult.set('Rejeitado'),
    });
  }
}
