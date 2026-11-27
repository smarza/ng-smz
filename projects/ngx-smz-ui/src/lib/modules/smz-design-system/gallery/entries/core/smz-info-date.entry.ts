import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SmzInfoDateModule } from '../../../../smz-info-date/smz-info-date.module';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

/**
 * Galeria: `smz-info-date` (data com os avisos ATRASADO e NOVO).
 *
 * Os avisos dependem do dia corrente. As datas são fixas e foram escolhidas para o relógio da captura
 * (10/03/2026 12:00): fora dele, os casos "hoje", "recente" e "futura" passam a valer como data passada.
 * Cena `now`: acrescenta um caso com a data do relógio corrente, que mostra o aviso NOVO em qualquer dia.
 */
@Component({
  selector: 'smz-gallery-smz-info-date-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzInfoDateModule, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Sem avisos (padrão)" [columns]="4">
      <smz-gallery-case label="data passada">
        <smz-info-date [date]="passada"></smz-info-date>
      </smz-gallery-case>
      <smz-gallery-case label="hoje">
        <smz-info-date [date]="hoje"></smz-info-date>
      </smz-gallery-case>
      <smz-gallery-case label="data futura">
        <smz-info-date [date]="futura"></smz-info-date>
      </smz-gallery-case>
      <smz-gallery-case label="sem data (não renderiza)">
        <smz-info-date [date]="semData"></smz-info-date>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Formato" [columns]="4">
      <smz-gallery-case label="shortDate (padrão)">
        <smz-info-date [date]="passada" format="shortDate"></smz-info-date>
      </smz-gallery-case>
      <smz-gallery-case label="short (data e hora)">
        <smz-info-date [date]="passada" format="short"></smz-info-date>
      </smz-gallery-case>
      <smz-gallery-case label="hover (tooltip com a data completa)" force="hover" target=".date_input">
        <smz-info-date [date]="passada"></smz-info-date>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Aviso de atraso (checkForDue)" [columns]="4">
      <smz-gallery-case label="data passada · ATRASADO">
        <smz-info-date [date]="passada" [checkForDue]="true"></smz-info-date>
      </smz-gallery-case>
      <smz-gallery-case label="ontem · ATRASADO">
        <smz-info-date [date]="ontem" [checkForDue]="true"></smz-info-date>
      </smz-gallery-case>
      <smz-gallery-case label="hoje · sem aviso">
        <smz-info-date [date]="hoje" [checkForDue]="true"></smz-info-date>
      </smz-gallery-case>
      <smz-gallery-case label="data futura · sem aviso">
        <smz-info-date [date]="futura" [checkForDue]="true"></smz-info-date>
      </smz-gallery-case>
      <smz-gallery-case label="short · ATRASADO">
        <smz-info-date [date]="passada" [checkForDue]="true" format="short"></smz-info-date>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Aviso de novidade (checkForNew + daysCount)" [columns]="4">
      <smz-gallery-case label="hoje, daysCount 0 · NOVO">
        <smz-info-date [date]="hoje" [checkForNew]="true"></smz-info-date>
      </smz-gallery-case>
      <smz-gallery-case label="2 dias atrás, daysCount 5 · NOVO">
        <smz-info-date [date]="recente" [checkForNew]="true" [daysCount]="5"></smz-info-date>
      </smz-gallery-case>
      <smz-gallery-case label="2 dias atrás, daysCount 0 · sem aviso">
        <smz-info-date [date]="recente" [checkForNew]="true"></smz-info-date>
      </smz-gallery-case>
      <smz-gallery-case label="9 dias atrás, daysCount 5 · sem aviso">
        <smz-info-date [date]="passada" [checkForNew]="true" [daysCount]="5"></smz-info-date>
      </smz-gallery-case>
      <smz-gallery-case label="data futura, daysCount 5 · sem aviso">
        <smz-info-date [date]="futura" [checkForNew]="true" [daysCount]="5"></smz-info-date>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Os dois avisos" [columns]="4">
      <smz-gallery-case label="2 dias atrás, daysCount 5 · ATRASADO e NOVO">
        <smz-info-date [date]="recente" [checkForDue]="true" [checkForNew]="true" [daysCount]="5"></smz-info-date>
      </smz-gallery-case>
      <smz-gallery-case label="hoje, daysCount 5 · só NOVO">
        <smz-info-date [date]="hoje" [checkForDue]="true" [checkForNew]="true" [daysCount]="5"></smz-info-date>
      </smz-gallery-case>
      <smz-gallery-case label="9 dias atrás, daysCount 5 · só ATRASADO">
        <smz-info-date [date]="passada" [checkForDue]="true" [checkForNew]="true" [daysCount]="5"></smz-info-date>
      </smz-gallery-case>
      <smz-gallery-case label="data futura, daysCount 5 · sem aviso">
        <smz-info-date [date]="futura" [checkForDue]="true" [checkForNew]="true" [daysCount]="5"></smz-info-date>
      </smz-gallery-case>
    </smz-gallery-section>

    @if (scene() === 'now') {
      <smz-gallery-section label="Relógio corrente" [columns]="4">
        <smz-gallery-case label="agora, daysCount 0 · NOVO">
          <smz-info-date [date]="agora" [checkForNew]="true"></smz-info-date>
        </smz-gallery-case>
      </smz-gallery-section>
    }
  `,
})
export class SmzInfoDateGalleryEntryComponent {
  protected readonly passada = new Date(2026, 2, 1, 9, 30, 0);
  protected readonly recente = new Date(2026, 2, 8, 14, 15, 0);
  protected readonly ontem = new Date(2026, 2, 9, 17, 45, 0);
  protected readonly hoje = new Date(2026, 2, 10, 8, 0, 0);
  protected readonly futura = new Date(2026, 3, 20, 10, 0, 0);
  protected readonly semData: Date | null = null;
  protected readonly agora = new Date();
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
}
