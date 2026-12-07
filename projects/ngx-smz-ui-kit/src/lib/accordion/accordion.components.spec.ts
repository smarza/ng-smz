// @vitest-environment jsdom
import '@angular/compiler';
import { ChangeDetectionStrategy, Component, Input, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { beforeAll, describe, expect, it } from 'vitest';
import { SmzAccordionComponent, SmzAccordionContentComponent, SmzAccordionHeaderComponent, SmzAccordionPanelComponent } from './accordion.components';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzAccordionComponent, SmzAccordionPanelComponent, SmzAccordionHeaderComponent, SmzAccordionContentComponent],
  template: `
    <ui-accordion>
      <ui-accordion-panel [value]="1"><ui-accordion-header>Livre</ui-accordion-header><ui-accordion-content>A</ui-accordion-content></ui-accordion-panel>
      <ui-accordion-panel [value]="2" disabled><ui-accordion-header>Travado</ui-accordion-header><ui-accordion-content>B</ui-accordion-content></ui-accordion-panel>
    </ui-accordion>
  `,
})
class HostComponent {}

/**
 * O vitest compila em JIT, sem a transformação do compilador do Angular que declara inputs de sinal.
 * Os decoradores abaixo fazem o que essa transformação faria (`isSignal: true`), só para este teste.
 */
function declararSinaisParaJit(): void {
  const declare = (proto: object, names: string[]): void => {
    for (const name of names) (Input({ isSignal: true, alias: name, required: false } as Input) as PropertyDecorator)(proto, name);
  };
  declare(SmzAccordionComponent.prototype, ['value', 'multiple', 'transitionOptions']);
  declare(SmzAccordionPanelComponent.prototype, ['value', 'disabled']);
}

describe('ui-accordion-panel [disabled] (smarza/ng-smz#140)', () => {
  beforeAll(() => {
    declararSinaisParaJit();
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  it('o cabeçalho desabilitado não tem tabindex, não recebe foco e não abre no clique', () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    document.body.appendChild(host);
    const [livre, travado] = Array.from(host.querySelectorAll<HTMLElement>('ui-accordion-header'));

    expect(livre.getAttribute('tabindex')).toBe('0');
    expect(travado.hasAttribute('tabindex')).toBe(false);
    expect(travado.getAttribute('aria-disabled')).toBe('true');

    travado.focus();
    expect(document.activeElement).not.toBe(travado);

    travado.click();
    fixture.detectChanges();
    expect(travado.getAttribute('aria-expanded')).toBe('false');

    livre.click();
    fixture.detectChanges();
    expect(livre.getAttribute('aria-expanded')).toBe('true');
    host.remove();
  });
});
