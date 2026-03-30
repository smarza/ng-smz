import { Component, computed, inject, signal } from '@angular/core';
import type { SmzRendererActionEvent } from '@ngx-smz/ui-spec-render';
import type { UiRenderHostOutcome } from '@ngx-smz/ui-spec-host';
import { UiDeclarativeRendererComponent } from '@ngx-smz/ui-spec-host';

import { DemoCodeBlockComponent } from '../../../components/demo-code-block/demo-code-block.component';
import { DeclarativeActionHandlersService } from '../../../declarative-actions/declarative-action-handlers.service';

const DEFAULT_MANUAL_SPEC_JSON = `{
  "version": "0.1.0",
  "root": "manual-spec-page",
  "elements": {
    "manual-spec-page": {
      "type": "Page",
      "props": { "title": "Spec colado manualmente" },
      "children": ["manual-spec-hint"]
    },
    "manual-spec-hint": {
      "type": "Text",
      "props": {
        "text": "Edite o JSON acima e clique em Aplicar para atualizar esta pré-visualização."
      }
    }
  }
}`;

@Component({
  selector: 'app-manual-spec-demo',
  standalone: true,
  imports: [UiDeclarativeRendererComponent, DemoCodeBlockComponent],
  templateUrl: './manual-spec-demo.component.html',
  styleUrl: './manual-spec-demo.component.scss',
})
export class ManualSpecDemoComponent {
  private readonly declarativeActionHandlers = inject(DeclarativeActionHandlersService);

  protected readonly specText = signal<string>(DEFAULT_MANUAL_SPEC_JSON);

  protected readonly appliedSpecification = signal<unknown | undefined>(undefined);

  protected readonly parseError = signal<string | null>(null);

  protected readonly lastActionEvent = signal<SmzRendererActionEvent | null>(null);

  protected readonly actionLogJson = computed(() => {
    const event = this.lastActionEvent();

    if (event === null) {
      return '';
    }

    return JSON.stringify(event, null, 2);
  });

  protected onSpecTextInput(event: Event): void {
    const target = event.target as HTMLTextAreaElement;

    this.specText.set(target.value);
  }

  protected applySpecification(): void {
    const text = this.specText().trim();

    if (text === '') {
      this.parseError.set('Cole um JSON de spec antes de aplicar.');
      this.appliedSpecification.set(undefined);

      return;
    }

    try {
      const parsed = JSON.parse(text) as unknown;

      this.appliedSpecification.set(parsed);
      this.parseError.set(null);
    }
    catch (error) {
      const message = error instanceof Error ? error.message : String(error);

      this.parseError.set(`JSON inválido: ${message}`);
    }
  }

  protected onHostOutcome(outcome: UiRenderHostOutcome): void {
    // eslint-disable-next-line no-console -- demo observability
    console.log('manual-spec-demo hostOutcome', outcome);
  }

  protected onAction(event: SmzRendererActionEvent): void {
    this.lastActionEvent.set(event);
    this.declarativeActionHandlers.handle(event);
  }
}
