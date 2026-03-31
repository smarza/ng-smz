import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgxsModule } from '@ngxs/store';
import Aura from '@primeuix/themes/aura';
import type { LoggingConfig } from '@ngx-smz/core';
import { NgxSmzUiModule, provideSmzCoreLogging, SmzControlType, SmzLoader, SmzUiBuilder } from '@ngx-smz/core';
import { validateUiSpecification } from '@ngx-smz/ui-spec';
import { providePrimeNG } from 'primeng/config';
import { beforeEach, describe, expect, it } from 'vitest';

import {
  UiRenderHostPreExecutionIssueCode,
  type UiRenderHostOutcome,
} from '../host-channel/ui-render-host-outcome.types';
import { normalizeUiRenderSpecificationInput } from '../specification-input/ui-render-specification-input';
import { resolveUiRenderSpecificationHostOutcome } from '../specification-input/resolve-ui-render-specification-host-outcome';
import { UiDeclarativeRendererComponent } from '../renderer/ui-declarative-renderer.component';

const testDialogsConfig = {
  dialogs: {
    behaviors: {
      showCancelButton: true,
      showConfirmButton: true,
      showCloseButton: true,
      showMaximizeButton: false,
      useAdvancedResponse: false,
      closeOnEscape: false,
      showHeader: true,
      showFooter: true,
      dismissableMask: false,
      contentPadding: '1.5em',
      baseZIndex: 0,
      includeComponentResponses: false,
    },
    builtInButtons: {
      confirmName: 'Confirm',
      confirmDependsOnValidation: true,
      cancelName: 'Cancel',
      cancelClass: 'p-button-outlined',
      okName: 'OK',
      okDependsOnValidation: false,
    },
    featureTemplate: { extraSmall: { row: 'col-12' } },
    dialogTemplate: { extraSmall: { row: 'col-12' }, extraLarge: { row: 'col-6' } },
  },
  forms: {
    behaviors: {
      avoidFocusOnLoad: true,
      debounceTime: 400,
      flattenResponse: true,
      runCustomFunctionsOnLoad: false,
      skipFunctionAfterNextEmit: false,
      showErrorsMethod: 'touched',
    },
    validators: { isRequired: true },
    validationMessages: [
      { type: 'required', message: 'Required.' },
      { type: 'minlength', message: 'Min length.' },
      { type: 'maxlength', message: 'Max length.' },
      { type: 'min', message: 'Min.' },
      { type: 'max', message: 'Max.' },
    ],
    multipleErrorMessagesLabel: 'Multiple errors',
    controlTypes: {
      [SmzControlType.MULTI_SELECT]: { defaultLabel: 'Choose' },
      [SmzControlType.FILE]: { fileAccept: 'image/*,application/pdf' },
    },
    formTemplates: {
      extraSmall: { horizontalAlignment: 'justify-between', verticalAlignment: 'items-start' },
      small: { horizontalAlignment: 'justify-between', verticalAlignment: 'items-start' },
    },
    groupTemplates: { extraSmall: { row: 'col-12' } },
    inputTemplates: { extraSmall: { row: 'col-12' } },
    globalStyleScale: 1,
  },
  charts: { emptyMessage: 'No data' },
};

const buttonId = 'catalog-btn';

const navigateButtonSpec = {
  version: '0.1.0',
  root: 'page',
  elements: {
    page: { type: 'Page', props: { title: 'P' }, children: [buttonId] },
    [buttonId]: {
      type: 'Button',
      props: {
        label: 'Nav',
        action: { name: 'navigate', params: { to: '/home' } },
      },
    },
  },
};

async function createUiDeclarativeRendererTestFixture(): Promise<ComponentFixture<UiDeclarativeRendererComponent>> {
  await TestBed.resetTestingModule();

  const builder = new SmzUiBuilder()
    .disableDiagnostics()
    .setApplicationName('ui-render-missing-handler-test')
    .setDialogsConfigManually(testDialogsConfig as never)
    .layouts({ debugMode: false, loader: { type: SmzLoader.CUBE, title: 'Loading', message: 'Please wait' } })
    .builder;

  await TestBed.configureTestingModule({
    imports: [NgxsModule.forRoot([]), NgxSmzUiModule.forRoot(builder), UiDeclarativeRendererComponent],
    providers: [
      provideRouter([]),
      providePrimeNG({
        theme: {
          preset: Aura,
          options: { darkModeSelector: '.app-dark' },
        },
      }),
      provideSmzCoreLogging(() => [
        {
          logging: signal<LoggingConfig>({
            enabled: false,
            production: false,
            level: 'error',
            restrictedScopes: [],
          }),
        },
      ]),
    ],
  }).compileComponents();

  return TestBed.createComponent(UiDeclarativeRendererComponent);
}

describe('missing default catalog handler (US4)', () => {
  let fixture: ComponentFixture<UiDeclarativeRendererComponent>;

  beforeEach(async () => {
    fixture = await createUiDeclarativeRendererTestFixture();
  });

  it('emits hostOutcome with missing_default_handler and does not emit action (SC-005)', async () => {
    const rawSpec = navigateButtonSpec;
    const normalized = normalizeUiRenderSpecificationInput(rawSpec);

    expect(validateUiSpecification(normalized)).toEqual([]);
    expect(resolveUiRenderSpecificationHostOutcome(normalized).status).toBe('specification_valid');

    fixture.componentRef.setInput('spec', rawSpec);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const rendererForTest = fixture.componentInstance as unknown as {
      readonly defaultCatalogActionRegistry: Record<string, unknown>;
    };

    delete rendererForTest.defaultCatalogActionRegistry['navigate'];

    const hostOutcomes: UiRenderHostOutcome[] = [];
    const receivedActions: unknown[] = [];

    fixture.componentInstance.hostOutcome.subscribe((outcome) => {
      hostOutcomes.push(outcome);
    });
    fixture.componentInstance.action.subscribe((event) => {
      receivedActions.push(event);
    });

    const compiled: HTMLElement = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector(`[data-testid="smz-json-button-${buttonId}"]`) as HTMLButtonElement | null;

    expect(button).not.toBeNull();

    button?.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(receivedActions.length).toBe(0);

    const missingHandlerIssue = hostOutcomes.find(
      (outcome) =>
        outcome.status === 'render_unsupported' &&
        outcome.issues.some((issue) => issue.code === UiRenderHostPreExecutionIssueCode.MISSING_DEFAULT_HANDLER),
    );

    expect(missingHandlerIssue).toBeDefined();

    if (missingHandlerIssue?.status === 'render_unsupported') {
      const issue = missingHandlerIssue.issues.find(
        (i) => i.code === UiRenderHostPreExecutionIssueCode.MISSING_DEFAULT_HANDLER,
      );

      expect(issue?.nodeId).toBe(buttonId);
      expect(issue?.message).toContain('navigate');
    }
  });
});
