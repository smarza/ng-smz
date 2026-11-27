import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzDragDropModule } from '../../../../../standalones/smz-drag-drop/smz-drag-drop.module';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

interface Tarefa {
  id: string;
  titulo: string;
  responsavel: string;
}

const A_FAZER: Tarefa[] = [
  { id: 'tar-1', titulo: 'Conferir notas fiscais de fevereiro', responsavel: 'Maria Souza' },
  { id: 'tar-2', titulo: 'Enviar balancete ao cliente', responsavel: 'Bruno Carvalho' },
  { id: 'tar-3', titulo: 'Agendar reunião de fechamento', responsavel: 'Carla Menezes' },
];

const CONCLUIDAS: Tarefa[] = [
  { id: 'tar-4', titulo: 'Emitir guia de impostos', responsavel: 'Diego Fernandes' },
];

/**
 * Galeria: diretivas `smzDraggable` e `smzDroppable` em repouso (sem arrasto em andamento).
 * As diretivas só marcam os elementos (`draggable`, classes `smz-draggable` / `smz-droppable`) e emitem os
 * eventos; a aparência dos cartões e das áreas é do app, e aqui usa só utilitários do tema.
 */
@Component({
  selector: 'smz-gallery-smz-drag-drop-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzDragDropModule, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Arrastáveis (smzDraggable)" [columns]="4">
      <smz-gallery-case label="padrão">
        <div smzDraggable [data]="aFazer[0]" [index]="0" class="flex w-full flex-col gap-1 border border-ui-line bg-ui-surface-2 p-3">
          <span class="text-ui-md text-ui-fg">{{ aFazer[0].titulo }}</span>
          <span class="text-ui-sm text-ui-fg-muted">{{ aFazer[0].responsavel }}</span>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="desabilitado (smzDraggableDisabled)">
        <div smzDraggable [smzDraggableDisabled]="true" [data]="aFazer[1]" [index]="1" class="flex w-full flex-col gap-1 border border-ui-line bg-ui-surface-2 p-3">
          <span class="text-ui-md text-ui-fg">{{ aFazer[1].titulo }}</span>
          <span class="text-ui-sm text-ui-fg-muted">{{ aFazer[1].responsavel }}</span>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="com alça (dragHandle)">
        <div smzDraggable dragHandle=".smz-gallery-alca" [data]="aFazer[2]" [index]="2" class="flex w-full items-center gap-3 border border-ui-line bg-ui-surface-2 p-3">
          <i class="smz-gallery-alca fa-solid fa-grip-vertical text-ui-fg-muted"></i>
          <div class="flex min-w-0 flex-col gap-1">
            <span class="text-ui-md text-ui-fg">{{ aFazer[2].titulo }}</span>
            <span class="text-ui-sm text-ui-fg-muted">{{ aFazer[2].responsavel }}</span>
          </div>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="escopos permitidos e bloqueados (allow / block) · efeito move">
        <div smzDraggable dragEffect="move" [allow]="permitidos" [block]="bloqueados" [data]="concluidas[0]" [index]="0" class="flex w-full flex-col gap-1 border border-ui-line bg-ui-surface-2 p-3">
          <span class="text-ui-md text-ui-fg">{{ concluidas[0].titulo }}</span>
          <span class="text-ui-sm text-ui-fg-muted">{{ concluidas[0].responsavel }}</span>
        </div>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Áreas de soltar (smzDroppable)" [columns]="3">
      <smz-gallery-case label="vazia · um escopo">
        <div smzDroppable="concluidas" dropEffect="move" class="flex h-32 w-full items-center justify-center border border-ui-line bg-ui-surface-1 p-3">
          <span class="text-ui-sm text-ui-fg-muted">Solte uma tarefa aqui</span>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="vazia · vários escopos">
        <div [smzDroppable]="permitidos" class="flex h-32 w-full items-center justify-center border border-ui-line bg-ui-surface-1 p-3">
          <span class="text-ui-sm text-ui-fg-muted">Aceita tarefas a fazer e concluídas</span>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="desabilitada (smzDroppableDisabled)">
        <div smzDroppable="arquivo" [smzDroppableDisabled]="true" class="flex h-32 w-full items-center justify-center border border-ui-line bg-ui-surface-1 p-3">
          <span class="text-ui-sm text-ui-fg-muted">Arquivo fechado</span>
        </div>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Quadro: listas que são origem e destino" [columns]="2">
      <smz-gallery-case label="A fazer · três cartões arrastáveis dentro de uma área de soltar">
        <div smzDroppable="a-fazer" class="flex w-full flex-col gap-2 border border-ui-line bg-ui-surface-1 p-3">
          @for (tarefa of aFazer; track tarefa.id; let indice = $index) {
            <div smzDraggable [allow]="permitidos" [data]="tarefa" [index]="indice" class="flex flex-col gap-1 border border-ui-line bg-ui-surface-2 p-3">
              <span class="text-ui-md text-ui-fg">{{ tarefa.titulo }}</span>
              <span class="text-ui-sm text-ui-fg-muted">{{ tarefa.responsavel }}</span>
            </div>
          }
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="Concluídas · um cartão">
        <div smzDroppable="concluidas" class="flex w-full flex-col gap-2 border border-ui-line bg-ui-surface-1 p-3">
          @for (tarefa of concluidas; track tarefa.id; let indice = $index) {
            <div smzDraggable [allow]="permitidos" [data]="tarefa" [index]="indice" class="flex flex-col gap-1 border border-ui-line bg-ui-surface-2 p-3">
              <span class="text-ui-md text-ui-fg">{{ tarefa.titulo }}</span>
              <span class="text-ui-sm text-ui-fg-muted">{{ tarefa.responsavel }}</span>
            </div>
          }
        </div>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class SmzDragDropGalleryEntryComponent {
  protected readonly aFazer = A_FAZER;
  protected readonly concluidas = CONCLUIDAS;
  protected readonly permitidos = ['a-fazer', 'concluidas'];
  protected readonly bloqueados = ['arquivo'];
}
