import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgxsModule } from '@ngxs/store';
import Aura from '@primeuix/themes/aura';
import type { LoggingConfig } from '@ngx-smz/core';
import { NgxSmzUiModule, provideSmzCoreLogging, SmzControlType, SmzLoader, SmzUiBuilder } from '@ngx-smz/core';
import type { SmzRendererActionEvent } from '@ngx-smz/ui-spec-render';
import { providePrimeNG } from 'primeng/config';
import { beforeEach, describe, expect, it } from 'vitest';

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

const validLoginSpecification: unknown = {
  version: '0.1.0',
  root: 'login-page',
  elements: {
    'login-page': {
      type: 'Page',
      props: { title: 'Login' },
      children: ['login-container'],
    },
    'login-container': {
      type: 'CenteredContainer',
      children: ['login-card'],
    },
    'login-card': {
      type: 'Card',
      children: ['login-heading', 'login-form'],
    },
    'login-heading': {
      type: 'Heading',
      props: {
        title: 'Welcome back',
        subtitle: 'Sign in',
      },
    },
    'login-form': {
      type: 'Form',
      props: { formId: 'login-form' },
      children: ['email', 'password', 'rememberMe', 'submit', 'forgot-password'],
    },
    email: {
      type: 'Input',
      props: {
        type: 'email',
        name: 'email',
        label: 'Email',
        validators: { required: true, email: true },
      },
    },
    password: {
      type: 'Input',
      props: {
        type: 'password',
        name: 'password',
        label: 'Password',
        validators: { required: true },
      },
    },
    rememberMe: {
      type: 'Checkbox',
      props: {
        name: 'rememberMe',
        label: 'Remember me',
        defaultValue: true,
      },
    },
    submit: {
      type: 'Button',
      props: {
        label: 'Sign in',
        variant: 'primary',
        action: { name: 'submit_form', params: { formId: 'login-form' } },
      },
    },
    'forgot-password': {
      type: 'Link',
      props: {
        label: 'Forgot password?',
        action: { name: 'navigate', params: { to: '/forgot-password' } },
      },
    },
  },
};

describe('UiDeclarativeRendererComponent runtime specification replacement (US3)', () => {
  let fixture: ComponentFixture<UiDeclarativeRendererComponent>;

  beforeEach(async () => {
    const builder = new SmzUiBuilder()
      .disableDiagnostics()
      .setApplicationName('ui-render-test')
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

    fixture = TestBed.createComponent(UiDeclarativeRendererComponent);
    fixture.componentRef.setInput('spec', validLoginSpecification);
    fixture.detectChanges();
  });

  it('re-renders host outcomes when the specification input is replaced', async () => {
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled: HTMLElement = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('[data-testid="ui-declarative-renderer-valid"]')).not.toBeNull();

    fixture.componentRef.setInput('spec', {
      version: '1.0.0',
      root: 'only-root',
      elements: {
        'only-root': {
          type: '',
          children: [],
        },
      },
    });
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(compiled.querySelector('[data-testid="ui-declarative-renderer-invalid"]')).not.toBeNull();
    expect(compiled.querySelector('[data-testid="ui-declarative-renderer-valid"]')).toBeNull();
  });

  it('emits submit_form with formContext when the primary button is activated (US2)', async () => {
    const received: SmzRendererActionEvent[] = [];
    const subscription = fixture.componentInstance.action.subscribe((event) => {
      received.push(event);
    });

    await fixture.whenStable();
    fixture.detectChanges();

    const compiled: HTMLElement = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector('[data-testid="smz-json-button-submit"]') as HTMLButtonElement | null;

    expect(button).not.toBeNull();

    button?.click();
    await fixture.whenStable();
    fixture.detectChanges();

    subscription.unsubscribe();

    expect(received.length).toBe(1);
    expect(received[0]).toMatchObject({
      actionName: 'submit_form',
      params: { formId: 'login-form' },
      formContext: {
        formId: 'login-form',
        valid: false,
      },
    });
  });
});
