import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgxsModule } from '@ngxs/store';
import Aura from '@primeuix/themes/aura';
import type { LoggingConfig } from '@ngx-smz/core';
import { NgxSmzUiModule, provideSmzCoreLogging, SmzControlType, SmzLoader, SmzUiBuilder } from '@ngx-smz/core';
import { providePrimeNG } from 'primeng/config';
import { beforeEach, describe, expect, it } from 'vitest';

import type { SmzJsonRenderSpec } from '../types/json-render-spec.types';
import type { SmzSpecificationValidationIssue } from '../types/json-render-events.types';
import { SmzJsonRendererComponent } from './smz-json-renderer.component';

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

const invalidFixtureSpecs: ReadonlyArray<{
  category: string;
  spec: unknown;
  expectedCode: string;
}> = [
  {
    category: 'duplicate node id',
    spec: {
      version: '0.1.0',
      root: {
        id: 'dup',
        type: 'smz.page',
        children: [{ id: 'dup', type: 'smz.text' }],
      },
    },
    expectedCode: 'DUPLICATE_NODE_ID',
  },
  {
    category: 'unknown node type',
    spec: {
      version: '0.1.0',
      root: { id: 'x', type: 'smz.not-in-catalog' },
    },
    expectedCode: 'UNKNOWN_NODE_TYPE',
  },
  {
    category: 'missing required property',
    spec: {
      version: '0.1.0',
      root: {
        id: 'h',
        type: 'smz.heading',
        props: {},
      },
    },
    expectedCode: 'MISSING_REQUIRED_PROP',
  },
  {
    category: 'submit references unknown form',
    spec: {
      version: '0.1.0',
      root: {
        id: 'b',
        type: 'smz.button',
        props: {
          label: 'Go',
          action: { type: 'submit', formId: 'missing-form' },
        },
      },
    },
    expectedCode: 'FORM_NOT_FOUND',
  },
  {
    category: 'invalid navigate target',
    spec: {
      version: '0.1.0',
      root: {
        id: 'l',
        type: 'smz.link',
        props: {
          label: 'External',
          action: { type: 'navigate', to: 'https://evil.com' },
        },
      },
    },
    expectedCode: 'INVALID_NAVIGATE_TARGET',
  },
];

describe('SmzJsonRendererComponent invalid specifications (US3)', () => {
  beforeEach(async () => {
    const builder = new SmzUiBuilder()
      .disableDiagnostics()
      .setApplicationName('json-render-invalid-test')
      .setDialogsConfigManually(testDialogsConfig as never)
      .layouts({ debugMode: false, loader: { type: SmzLoader.CUBE, title: 'Loading', message: 'Please wait' } })
      .builder;

    await TestBed.configureTestingModule({
      imports: [NgxsModule.forRoot([]), NgxSmzUiModule.forRoot(builder), SmzJsonRendererComponent],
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
  });

  it.each(invalidFixtureSpecs)(
    'emits non-empty specificationInvalid and hides success UI for $category ($expectedCode)',
    async ({ spec, expectedCode }) => {
      const emitted: SmzSpecificationValidationIssue[][] = [];
      const fixture: ComponentFixture<SmzJsonRendererComponent> = TestBed.createComponent(SmzJsonRendererComponent);

      fixture.componentInstance.specificationInvalid.subscribe((issues) => {
        emitted.push(issues);
      });

      fixture.componentRef.setInput('spec', spec as SmzJsonRenderSpec);
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();

      const lastPayload = emitted[emitted.length - 1];

      expect(lastPayload.length).toBeGreaterThan(0);
      expect(lastPayload.some((issue) => issue.code === expectedCode)).toBe(true);

      const compiled: HTMLElement = fixture.nativeElement as HTMLElement;

      expect(compiled.querySelector('[data-testid="smz-json-renderer-valid"]')).toBeNull();
      expect(compiled.querySelector('[data-testid="smz-json-renderer-invalid"]')).not.toBeNull();
    },
  );
});
