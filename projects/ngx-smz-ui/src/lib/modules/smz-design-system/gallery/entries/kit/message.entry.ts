import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzMessageComponent, SmzMessageSeverity } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

interface MessageSample {
  severity: SmzMessageSeverity;
  text: string;
  icon: string;
}

/** Galeria: mensagem inline em todas as severidades, com e sem ícone, texto curto e longo. */
@Component({
  selector: 'smz-gallery-message-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzMessageComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Severidades" [columns]="3">
      @for (sample of samples; track sample.severity) {
        <smz-gallery-case [label]="sample.severity">
          <ui-message class="w-full" [severity]="sample.severity" [text]="sample.text" />
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Com ícone" [columns]="3">
      @for (sample of samples; track sample.severity) {
        <smz-gallery-case [label]="sample.severity + ' · ícone'">
          <ui-message class="w-full" [severity]="sample.severity" [text]="sample.text" [icon]="sample.icon" />
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Conteúdo" [columns]="2">
      <smz-gallery-case label="conteúdo projetado">
        <ui-message class="w-full" severity="info">Sua sessão expira em 5 minutos.</ui-message>
      </smz-gallery-case>
      <smz-gallery-case label="conteúdo projetado · ícone">
        <ui-message class="w-full" severity="warn" icon="fa-solid fa-triangle-exclamation">Há campos obrigatórios em branco.</ui-message>
      </smz-gallery-case>
      <smz-gallery-case label="texto longo (quebra de linha)">
        <ui-message class="w-full" severity="error" [text]="longText" />
      </smz-gallery-case>
      <smz-gallery-case label="texto longo · ícone">
        <ui-message class="w-full" severity="error" icon="fa-solid fa-circle-xmark" [text]="longText" />
      </smz-gallery-case>
      <smz-gallery-case label="largura do conteúdo">
        <div class="flex"><ui-message severity="success" icon="fa-solid fa-circle-check" text="Salvo." /></div>
      </smz-gallery-case>
      <smz-gallery-case label="só ícone (sem texto)">
        <div class="flex"><ui-message severity="secondary" icon="fa-solid fa-circle-info" /></div>
      </smz-gallery-case>
      <smz-gallery-case label="severidade desconhecida (cai em info)">
        <ui-message class="w-full" severity="help" text="Severidade fora do vocabulário usa o tom de info." />
      </smz-gallery-case>
      <smz-gallery-case label="severidade nula (cai em info)">
        <ui-message class="w-full" [severity]="null" text="Sem severidade usa o tom de info." />
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class MessageGalleryEntryComponent {
  protected readonly samples: MessageSample[] = [
    { severity: 'info', text: 'Uma nova versão está disponível.', icon: 'fa-solid fa-circle-info' },
    { severity: 'success', text: 'Cadastro salvo com sucesso.', icon: 'fa-solid fa-circle-check' },
    { severity: 'warn', text: 'O prazo de entrega vence amanhã.', icon: 'fa-solid fa-triangle-exclamation' },
    { severity: 'error', text: 'Não foi possível salvar o cadastro.', icon: 'fa-solid fa-circle-xmark' },
    { severity: 'secondary', text: 'Nenhuma alteração pendente.', icon: 'fa-solid fa-circle-minus' },
  ];

  protected readonly longText =
    'Não foi possível concluir a importação: 14 linhas da planilha têm CPF inválido e 3 linhas estão sem data de admissão. Corrija o arquivo e envie novamente.';
}
