import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzTemplateDirective, SmzTimelineAlign, SmzUiTimelineComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

interface Evento {
  titulo: string;
  data: string;
  responsavel: string;
  icone: string;
}

/** Galeria: linha do tempo vertical e horizontal em todos os alinhamentos, com marcador e lado oposto por template. */
@Component({
  selector: 'smz-gallery-timeline-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzUiTimelineComponent, SmzTemplateDirective, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Vertical · só conteúdo" [columns]="3">
      @for (align of verticais; track align) {
        <smz-gallery-case [label]="'align ' + align">
          <ui-timeline class="w-full" [value]="eventos" [align]="align">
            <ng-template smzTemplate="content" let-evento>{{ evento.titulo }}</ng-template>
          </ui-timeline>
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Vertical · conteúdo e lado oposto" [columns]="3">
      @for (align of verticais; track align) {
        <smz-gallery-case [label]="'align ' + align">
          <ui-timeline class="w-full" [value]="eventos" [align]="align">
            <ng-template smzTemplate="opposite" let-evento><span class="text-ui-fg-muted">{{ evento.data }}</span></ng-template>
            <ng-template smzTemplate="content" let-evento>{{ evento.titulo }}</ng-template>
          </ui-timeline>
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Horizontal · só conteúdo" [columns]="2">
      @for (align of horizontais; track align) {
        <smz-gallery-case [label]="'align ' + align">
          <ui-timeline class="w-full" [value]="eventos" [align]="align">
            <ng-template smzTemplate="content" let-evento>{{ evento.titulo }}</ng-template>
          </ui-timeline>
        </smz-gallery-case>
      }
      @for (align of verticais; track align) {
        <smz-gallery-case [label]="'layout horizontal · align ' + align">
          <ui-timeline class="w-full" layout="horizontal" [value]="eventos" [align]="align">
            <ng-template smzTemplate="content" let-evento>{{ evento.titulo }}</ng-template>
          </ui-timeline>
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Horizontal · conteúdo e lado oposto" [columns]="2">
      @for (align of horizontais; track align) {
        <smz-gallery-case [label]="'align ' + align">
          <ui-timeline class="w-full" [value]="eventos" [align]="align">
            <ng-template smzTemplate="opposite" let-evento><span class="text-ui-fg-muted">{{ evento.data }}</span></ng-template>
            <ng-template smzTemplate="content" let-evento>{{ evento.titulo }}</ng-template>
          </ui-timeline>
        </smz-gallery-case>
      }
      <smz-gallery-case label="layout horizontal · align alternate">
        <ui-timeline class="w-full" layout="horizontal" align="alternate" [value]="eventos">
          <ng-template smzTemplate="opposite" let-evento><span class="text-ui-fg-muted">{{ evento.data }}</span></ng-template>
          <ng-template smzTemplate="content" let-evento>{{ evento.titulo }}</ng-template>
        </ui-timeline>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Marcador e conteúdo por template" [columns]="2">
      <smz-gallery-case label="vertical · marcador com ícone">
        <ui-timeline class="w-full" [value]="eventos">
          <ng-template smzTemplate="marker" let-evento>
            <span class="flex h-8 w-8 shrink-0 items-center justify-center border border-ui-line bg-ui-surface-3"><i [class]="evento.icone" aria-hidden="true"></i></span>
          </ng-template>
          <ng-template smzTemplate="content" let-evento>
            <span class="flex flex-col">
              <span>{{ evento.titulo }}</span>
              <span class="text-ui-fg-muted">{{ evento.responsavel }} · {{ evento.data }}</span>
            </span>
          </ng-template>
        </ui-timeline>
      </smz-gallery-case>
      <smz-gallery-case label="vertical · alternate, marcador numerado (index)">
        <ui-timeline class="w-full" align="alternate" [value]="eventos">
          <ng-template smzTemplate="marker" let-index="index">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center border border-ui-line bg-ui-surface-3">{{ index + 1 }}</span>
          </ng-template>
          <ng-template smzTemplate="opposite" let-evento><span class="text-ui-fg-muted">{{ evento.data }}</span></ng-template>
          <ng-template smzTemplate="content" let-evento>{{ evento.titulo }}</ng-template>
        </ui-timeline>
      </smz-gallery-case>
      <smz-gallery-case label="horizontal · marcador com ícone">
        <ui-timeline class="w-full" layout="horizontal" [value]="eventos">
          <ng-template smzTemplate="marker" let-evento>
            <span class="flex h-8 w-8 shrink-0 items-center justify-center border border-ui-line bg-ui-surface-3"><i [class]="evento.icone" aria-hidden="true"></i></span>
          </ng-template>
          <ng-template smzTemplate="content" let-evento>
            <span class="flex flex-col">
              <span>{{ evento.titulo }}</span>
              <span class="text-ui-fg-muted">{{ evento.data }}</span>
            </span>
          </ng-template>
        </ui-timeline>
      </smz-gallery-case>
      <smz-gallery-case label="vertical · conteúdo longo (quebra)">
        <ui-timeline class="w-full" [value]="doisEventos">
          <ng-template smzTemplate="content" let-evento>
            <span class="flex flex-col gap-1">
              <span>{{ evento.titulo }}</span>
              <span class="text-ui-fg-muted">Registrado por {{ evento.responsavel }} em {{ evento.data }}, com anexos conferidos e parecer favorável do setor responsável.</span>
            </span>
          </ng-template>
        </ui-timeline>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Quantidade de eventos" [columns]="4">
      <smz-gallery-case label="vertical · um evento">
        <ui-timeline class="w-full" [value]="umEvento">
          <ng-template smzTemplate="content" let-evento>{{ evento.titulo }}</ng-template>
        </ui-timeline>
      </smz-gallery-case>
      <smz-gallery-case label="horizontal · um evento">
        <ui-timeline class="w-full" layout="horizontal" [value]="umEvento">
          <ng-template smzTemplate="content" let-evento>{{ evento.titulo }}</ng-template>
        </ui-timeline>
      </smz-gallery-case>
      <smz-gallery-case label="vertical · sem eventos">
        <ui-timeline class="w-full" [value]="[]">
          <ng-template smzTemplate="content" let-evento>{{ evento.titulo }}</ng-template>
        </ui-timeline>
      </smz-gallery-case>
      <smz-gallery-case label="sem templates (só marcadores)">
        <ui-timeline class="w-full" [value]="doisEventos" />
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class TimelineGalleryEntryComponent {
  protected readonly verticais: SmzTimelineAlign[] = ['left', 'right', 'alternate'];
  protected readonly horizontais: SmzTimelineAlign[] = ['top', 'bottom'];

  protected readonly eventos: Evento[] = [
    { titulo: 'Pedido criado', data: '10/03/2025 09h15', responsavel: 'Ana Souza', icone: 'fa-solid fa-cart-shopping' },
    { titulo: 'Pagamento aprovado', data: '10/03/2025 14h40', responsavel: 'Bruno Lima', icone: 'fa-solid fa-credit-card' },
    { titulo: 'Enviado à transportadora', data: '12/03/2025 08h00', responsavel: 'Carla Dias', icone: 'fa-solid fa-truck' },
    { titulo: 'Entregue', data: '15/03/2025 16h20', responsavel: 'Diego Reis', icone: 'fa-solid fa-check' },
  ];

  protected readonly doisEventos: Evento[] = this.eventos.slice(0, 2);
  protected readonly umEvento: Evento[] = this.eventos.slice(0, 1);
}
