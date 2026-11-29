import { Component, signal } from '@angular/core';
import { SmzTooltipTouchSupportModule } from '@ngx-smz/core';
import { SmzButtonComponent, SmzTooltipDirective, SmzTooltipOptions, SmzTooltipPosition } from '@ngx-smz/ui-kit';
import { DemoCodeBlockComponent } from '../../../components/demo-code-block/demo-code-block.component';

const POSITIONS: SmzTooltipPosition[] = ['top', 'bottom', 'left', 'right', 'top-start', 'top-end', 'bottom-start', 'bottom-end'];
const SEVERITIES = ['primary', 'secondary', 'success', 'warning', 'danger'] as const;

interface ToolbarAction {
  id: string;
  icon: string;
  label: string;
  shortcut: string;
}

@Component({
  selector: 'app-tooltip-demo',
  standalone: true,
  imports: [SmzButtonComponent, SmzTooltipDirective, SmzTooltipTouchSupportModule, DemoCodeBlockComponent],
  templateUrl: './tooltip-demo.component.html',
})
export class TooltipDemoComponent {
  public readonly positions = POSITIONS;
  public readonly severities = SEVERITIES;
  public readonly toolbar: ToolbarAction[] = [
    { id: 'save', icon: 'fa-solid fa-floppy-disk', label: 'Salvar', shortcut: 'Ctrl+S' },
    { id: 'undo', icon: 'fa-solid fa-rotate-left', label: 'Desfazer', shortcut: 'Ctrl+Z' },
    { id: 'redo', icon: 'fa-solid fa-rotate-right', label: 'Refazer', shortcut: 'Ctrl+Shift+Z' },
    { id: 'find', icon: 'fa-solid fa-magnifying-glass', label: 'Pesquisar', shortcut: 'Ctrl+F' },
  ];
  public readonly longName = 'Plataforma de produção P-76 (Bacia de Santos, campo de Búzios)';
  public readonly shortName = 'P-76';
  public readonly grouped: SmzTooltipOptions = { tooltipPosition: 'right', tooltipVariant: 'light', tooltipTitle: 'tooltipOptions', showDelay: 0 };
  public readonly linkClicks = signal(0);

  public readonly basicSnippet = `<button smzButton label="Salvar" smzTooltip="Salvar alterações" tooltipShortcut="Ctrl+S"></button>

<button smzButton label="Exportar" smzTooltip="Gera um arquivo .xlsx com os filtros atuais."
  tooltipTitle="Exportar para Excel" tooltipVariant="light" tooltipPosition="bottom-start"></button>

<i class="fa-solid fa-circle-info" [smzTooltip]="ajuda" tooltipVariant="light"></i>
<ng-template #ajuda>Conteúdo livre, com <a href="/docs">link</a>.</ng-template>`;
  public readonly overflowSnippet = `<!-- só aparece quando o texto está cortado -->
<span class="block truncate" [smzTooltip]="nome" tooltipOnOverflow>{{ nome }}</span>

<!-- botão desabilitado não emite eventos de mouse: o tooltip vai no wrapper e o botão fica com pointer-events-none -->
<span tabindex="0" smzTooltip="Preencha os campos obrigatórios para salvar">
  <button smzButton label="Salvar" class="pointer-events-none" disabled></button>
</span>`;
  public readonly defaultsSnippet = `// app.config.ts
providers: [provideSmzTooltipDefaults({ variant: 'light', showDelay: 200, warmupWindow: 500 })]`;

  public countLinkClick(event: Event): void {
    event.preventDefault();
    this.linkClicks.update((count) => count + 1);
  }
}
