// @vitest-environment jsdom
import '@angular/compiler';
import { ChangeDetectionStrategy, Component, ContentChild, ContentChildren, Input, TemplateRef, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { beforeAll, describe, expect, it } from 'vitest';
import { SmzTemplateDirective } from '../core/template.directive';
import { SmzSelectButtonComponent } from './select-button.component';

interface Pasta {
  icon: string;
  tooltip: string;
  count: number;
}

const PASTAS: Pasta[] = [
  { icon: 'fa-solid fa-inbox', tooltip: 'Caixa de Entrada', count: 3 },
  { icon: 'fa-solid fa-box-archive', tooltip: 'Arquivadas', count: 0 },
];

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzSelectButtonComponent],
  template: `
    <ui-select-button [options]="pastas" optionLabel="tooltip">
      <ng-template #item let-pasta let-selected="selected">
        <i data-test="icon" [class]="pasta.icon"></i>
        <span data-test="count" [attr.data-selected]="selected">({{ pasta.count }})</span>
      </ng-template>
    </ui-select-button>
  `,
})
class ReferenciaHostComponent {
  protected readonly pastas = PASTAS;
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzSelectButtonComponent, SmzTemplateDirective],
  template: `
    <ui-select-button [options]="pastas" optionLabel="tooltip">
      <ng-template smzTemplate="item" let-pasta let-index="index"><b data-test="item">{{ index }}:{{ pasta.tooltip }}</b></ng-template>
    </ui-select-button>
  `,
})
class DiretivaHostComponent {
  protected readonly pastas = PASTAS;
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzSelectButtonComponent],
  template: '<ui-select-button [options]="opcoes" />',
})
class SemTemplateHostComponent {
  protected readonly opcoes = [{ label: 'Lista', value: 'lista', icon: 'fa-solid fa-list' }, { label: 'Grade', value: 'grade' }];
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzSelectButtonComponent],
  template: `
    <ui-select-button [options]="pastas">
      <ng-template #item let-pasta><span class="sr-only">{{ pasta.tooltip }}</span> ({{ pasta.count }})</ng-template>
    </ui-select-button>
  `,
})
class TemplateSemRotuloHostComponent {
  protected readonly pastas = PASTAS;
}

function render<T>(type: new () => T): HTMLElement {
  TestBed.resetTestingModule();
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  const fixture = TestBed.createComponent(type);
  fixture.detectChanges();

  return fixture.nativeElement as HTMLElement;
}

const options = (host: HTMLElement): HTMLButtonElement[] => Array.from(host.querySelectorAll<HTMLButtonElement>('[data-smz-part="option"]'));

/**
 * O vitest compila em JIT, sem a transformação do compilador do Angular que declara inputs e queries de sinal.
 * Os decoradores abaixo fazem o que essa transformação faria (`isSignal: true`), só para este teste.
 */
function declararSinaisParaJit(): void {
  const proto = SmzSelectButtonComponent.prototype;
  const inputs = ['options', 'optionLabel', 'optionValue', 'optionDisabled', 'dataKey', 'multiple', 'allowEmpty', 'size', 'styleClass', 'appendTo', 'disabled'];
  for (const name of inputs) (Input({ isSignal: true, alias: name, required: false } as Input) as PropertyDecorator)(proto, name);
  (ContentChildren(SmzTemplateDirective, { isSignal: true, descendants: false } as ContentChildren) as PropertyDecorator)(proto, 'templates');
  (ContentChild('item', { isSignal: true, read: TemplateRef, descendants: true } as ContentChild) as PropertyDecorator)(proto, 'itemRef');
  (Input({ isSignal: true, alias: 'smzTemplate', required: true } as Input) as PropertyDecorator)(SmzTemplateDirective.prototype, 'name');
}

describe('ui-select-button com template de item (smarza/ng-smz#156)', () => {
  beforeAll(() => {
    declararSinaisParaJit();
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  it('desenha o template da referência #item com a opção como contexto, sem o rótulo de optionLabel', () => {
    const host = render(ReferenciaHostComponent);
    const buttons = options(host);

    expect(buttons).toHaveLength(2);
    expect(buttons[0].querySelector('[data-test="icon"]')?.classList.contains('fa-inbox')).toBe(true);
    expect(buttons[0].querySelector('[data-test="count"]')?.textContent).toBe('(3)');
    expect(buttons[0].querySelector('[data-test="count"]')?.getAttribute('data-selected')).toBe('false');
    expect(buttons[1].querySelector('[data-test="icon"]')?.classList.contains('fa-box-archive')).toBe(true);
    expect(buttons[1].textContent?.trim()).toBe('(0)');
    // O rótulo de `optionLabel` vira o nome acessível do botão.
    expect(buttons[0].getAttribute('aria-label')).toBe('Caixa de Entrada');
    expect(buttons[1].getAttribute('aria-label')).toBe('Arquivadas');
  });

  it('aceita smzTemplate="item", com o índice no contexto', () => {
    const host = render(DiretivaHostComponent);

    expect(options(host).map((button) => button.querySelector('[data-test="item"]')?.textContent)).toEqual(['0:Caixa de Entrada', '1:Arquivadas']);
  });

  it('com template e sem optionLabel nem label, não põe aria-label: o nome vem do conteúdo do template', () => {
    const buttons = options(render(TemplateSemRotuloHostComponent));

    expect(buttons.map((button) => button.hasAttribute('aria-label'))).toEqual([false, false]);
    expect(buttons[0].textContent?.trim()).toBe('Caixa de Entrada (3)');
  });

  it('sem template, continua com ícone e rótulo e sem aria-label', () => {
    const host = render(SemTemplateHostComponent);
    const buttons = options(host);

    expect(Array.from(buttons[0].querySelector('i')?.classList ?? []).sort()).toEqual(['fa-list', 'fa-solid']);
    expect(buttons[0].textContent?.trim()).toBe('Lista');
    expect(buttons[1].querySelector('i')).toBeNull();
    expect(buttons[0].hasAttribute('aria-label')).toBe(false);
  });
});
