import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgxsModule } from '@ngxs/store';
import Aura from '@primeuix/themes/aura';
import type { LoggingConfig } from '@ngx-smz/core';
import { NgxSmzUiModule, provideSmzCoreLogging, SmzControlType, SmzLoader, SmzUiBuilder } from '@ngx-smz/core';
import { JSON_RENDER_CATALOG_ACTION_NAMES, type JsonRenderCatalogActionName } from '@ngx-smz/ui-spec';
import { validateUiSpecification } from '@ngx-smz/ui-spec';
import type { SmzBeforeCatalogActionEvent } from '@ngx-smz/ui-spec-render';
import { providePrimeNG } from 'primeng/config';
import { beforeEach, describe, expect, it } from 'vitest';

import {
  UiRenderHostPreExecutionIssueCode,
  type UiRenderHostOutcome,
} from '../host-channel/ui-render-host-outcome.types';
import { normalizeUiRenderSpecificationInput } from '../specification-input/ui-render-specification-input';
import { resolveUiRenderSpecificationHostOutcome } from '../specification-input/resolve-ui-render-specification-host-outcome';
import { UiDeclarativeRendererComponent } from './ui-declarative-renderer.component';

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

/**
 * Minimal valid declarative document that exercises the **button** path for each catalog `actionName` (**SC-001**).
 */
function buildMinimalCatalogActionSpec(actionName: JsonRenderCatalogActionName): unknown {
  if (actionName === 'submit_form' || actionName === 'submitForm') {
    return {
      version: '0.1.0',
      root: 'page',
      elements: {
        page: { type: 'Page', props: { title: 'P' }, children: ['form'] },
        form: {
          type: 'Form',
          props: { formId: 'minimal-form' },
          children: ['email', buttonId],
        },
        email: {
          type: 'Input',
          props: {
            type: 'email',
            name: 'email',
            label: 'Email',
            validators: { required: false },
          },
        },
        [buttonId]: {
          type: 'Button',
          props: {
            label: 'Submit',
            action: { name: actionName, params: { formId: 'minimal-form' } },
          },
        },
      },
    };
  }

  if (actionName === 'validateForm') {
    return {
      version: '0.1.0',
      root: 'page',
      elements: {
        page: { type: 'Page', props: { title: 'P' }, children: ['form'] },
        form: {
          type: 'Form',
          props: { formId: 'minimal-form' },
          children: ['email', buttonId],
        },
        email: {
          type: 'Input',
          props: {
            type: 'email',
            name: 'email',
            label: 'Email',
            validators: { required: false },
          },
        },
        [buttonId]: {
          type: 'Button',
          props: {
            label: 'Validate',
            action: {
              name: 'validateForm',
              params: { formId: 'minimal-form', statePath: '/formValidation' },
            },
          },
        },
      },
    };
  }

  if (actionName === 'navigate') {
    return {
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
  }

  return {
    version: '0.1.0',
    root: 'page',
    elements: {
      page: { type: 'Page', props: { title: 'P' }, children: [buttonId] },
      [buttonId]: {
        type: 'Button',
        props: {
          label: 'Act',
          action: { name: actionName, params: {} },
        },
      },
    },
  };
}

async function createUiDeclarativeRendererTestFixture(): Promise<ComponentFixture<UiDeclarativeRendererComponent>> {
  await TestBed.resetTestingModule();

  const builder = new SmzUiBuilder()
    .disableDiagnostics()
    .setApplicationName('ui-render-before-action-test')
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

describe('UiDeclarativeRendererComponent beforeCatalogAction (US1)', () => {
  let fixture: ComponentFixture<UiDeclarativeRendererComponent>;

  beforeEach(async () => {
    fixture = await createUiDeclarativeRendererTestFixture();
  });

  for (const actionName of JSON_RENDER_CATALOG_ACTION_NAMES) {
    it(`emits pre-execution before any default handler for ${actionName} (SC-001)`, async () => {
      const rawSpec = buildMinimalCatalogActionSpec(actionName);
      const normalized = normalizeUiRenderSpecificationInput(rawSpec);

      expect(validateUiSpecification(normalized)).toEqual([]);
      expect(resolveUiRenderSpecificationHostOutcome(normalized).status).toBe('specification_valid');

      fixture.componentRef.setInput('spec', rawSpec);
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();

      const sequence: string[] = [];
      let lastBefore: SmzBeforeCatalogActionEvent | undefined;

      const subscriptionBefore = fixture.componentInstance.beforeCatalogAction.subscribe((event) => {
        lastBefore = event;
        sequence.push('before');
      });
      const subscriptionAction = fixture.componentInstance.action.subscribe(() => {
        sequence.push('action');
      });
      const subscriptionState = fixture.componentInstance.stateBindingChange.subscribe(() => {
        sequence.push('stateBinding');
      });

      const compiled: HTMLElement = fixture.nativeElement as HTMLElement;
      const button = compiled.querySelector(`[data-testid="smz-json-button-${buttonId}"]`) as HTMLButtonElement | null;

      expect(button).not.toBeNull();

      button?.click();
      await fixture.whenStable();
      fixture.detectChanges();

      subscriptionBefore.unsubscribe();
      subscriptionAction.unsubscribe();
      subscriptionState.unsubscribe();

      expect(lastBefore?.actionName).toBe(actionName);
      expect(lastBefore?.metadata?.sourceNodeId).toBe(buttonId);

      const indexBefore = sequence.indexOf('before');
      const indexAction = sequence.indexOf('action');
      const indexState = sequence.indexOf('stateBinding');

      const defaultIndices = [indexAction, indexState].filter((index) => index >= 0);
      const firstDefault = defaultIndices.length > 0 ? Math.min(...defaultIndices) : -1;

      expect(indexBefore).toBeGreaterThanOrEqual(0);
      expect(firstDefault).toBeGreaterThanOrEqual(0);
      expect(indexBefore).toBeLessThan(firstDefault);
    });
  }
});

describe('UiDeclarativeRendererComponent beforeCatalogAction (US2)', () => {
  let fixture: ComponentFixture<UiDeclarativeRendererComponent>;

  beforeEach(async () => {
    fixture = await createUiDeclarativeRendererTestFixture();
  });

  it('cancelDefault() prevents the default catalog handler (SC-002)', async () => {
    const rawSpec = buildMinimalCatalogActionSpec('navigate');
    fixture.componentRef.setInput('spec', rawSpec);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const receivedActions: unknown[] = [];

    fixture.componentInstance.beforeCatalogAction.subscribe((event) => {
      event.cancelDefault();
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
  });

  it('without a beforeCatalogAction subscriber, the default handler still runs (SC-002, A-001b)', async () => {
    const rawSpec = buildMinimalCatalogActionSpec('navigate');
    fixture.componentRef.setInput('spec', rawSpec);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const receivedActions: unknown[] = [];

    fixture.componentInstance.action.subscribe((event) => {
      receivedActions.push(event);
    });

    const compiled: HTMLElement = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector(`[data-testid="smz-json-button-${buttonId}"]`) as HTMLButtonElement | null;

    expect(button).not.toBeNull();

    button?.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(receivedActions.length).toBe(1);
  });

  it('subscriber throw cancels default and emits structured hostOutcome (R6)', async () => {
    const rawSpec = buildMinimalCatalogActionSpec('navigate');
    fixture.componentRef.setInput('spec', rawSpec);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const hostOutcomes: UiRenderHostOutcome[] = [];
    const receivedActions: unknown[] = [];

    fixture.componentInstance.hostOutcome.subscribe((outcome) => {
      hostOutcomes.push(outcome);
    });
    fixture.componentInstance.beforeCatalogAction.subscribe(() => {
      throw new Error('integrator boom');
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

    const subscriberFailure = hostOutcomes.find(
      (outcome) =>
        outcome.status === 'render_unsupported' &&
        outcome.issues.some((issue) => issue.code === UiRenderHostPreExecutionIssueCode.SUBSCRIBER_ERROR),
    );

    expect(subscriberFailure).toBeDefined();

    if (subscriberFailure?.status === 'render_unsupported') {
      expect(subscriberFailure.issues[0]?.message).toContain('integrator boom');
    }
  });
});

describe('UiDeclarativeRendererComponent beforeCatalogAction Link parity (A-002)', () => {
  let fixture: ComponentFixture<UiDeclarativeRendererComponent>;

  beforeEach(async () => {
    fixture = await createUiDeclarativeRendererTestFixture();
  });

  it('emits pre-execution before navigate default for Link activation', async () => {
    const linkId = 'link-navigate';

    const rawSpec = {
      version: '0.1.0',
      root: 'page',
      elements: {
        page: { type: 'Page', props: { title: 'P' }, children: [linkId] },
        [linkId]: {
          type: 'Link',
          props: {
            label: 'Go',
            action: { name: 'navigate', params: { to: '/home' } },
          },
        },
      },
    };

    const normalized = normalizeUiRenderSpecificationInput(rawSpec);

    expect(validateUiSpecification(normalized)).toEqual([]);
    expect(resolveUiRenderSpecificationHostOutcome(normalized).status).toBe('specification_valid');

    fixture.componentRef.setInput('spec', rawSpec);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const sequence: string[] = [];
    let lastBefore: SmzBeforeCatalogActionEvent | undefined;

    const subscriptionBefore = fixture.componentInstance.beforeCatalogAction.subscribe((event) => {
      lastBefore = event;
      sequence.push('before');
    });
    const subscriptionAction = fixture.componentInstance.action.subscribe(() => {
      sequence.push('action');
    });

    const compiled: HTMLElement = fixture.nativeElement as HTMLElement;
    const link = compiled.querySelector(`[data-testid="smz-json-link-${linkId}"]`) as HTMLAnchorElement | null;

    expect(link).not.toBeNull();

    link?.click();
    await fixture.whenStable();
    fixture.detectChanges();

    subscriptionBefore.unsubscribe();
    subscriptionAction.unsubscribe();

    expect(lastBefore?.actionName).toBe('navigate');
    expect(lastBefore?.metadata?.sourceNodeId).toBe(linkId);

    const indexBefore = sequence.indexOf('before');
    const indexAction = sequence.indexOf('action');

    expect(indexBefore).toBeGreaterThanOrEqual(0);
    expect(indexAction).toBeGreaterThanOrEqual(0);
    expect(indexBefore).toBeLessThan(indexAction);
  });
});
