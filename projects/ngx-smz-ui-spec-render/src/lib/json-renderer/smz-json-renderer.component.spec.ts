import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgxsModule } from '@ngxs/store';
import Aura from '@primeuix/themes/aura';
import type { LoggingConfig } from '@ngx-smz/core';
import { NgxSmzUiModule, provideSmzCoreLogging, SmzControlType, SmzLoader, SmzUiBuilder } from '@ngx-smz/core';
import { providePrimeNG } from 'primeng/config';
import { beforeEach, describe, expect, it } from 'vitest';

import { buildSmzFormFromFormSubtree } from '../forms/form-factory';
import type { SmzJsonRenderSpec } from '../types/json-render-spec.types';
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

const validLoginSpec: SmzJsonRenderSpec = {
  version: '0.1.0',
  root: {
    id: 'login-page',
    type: 'smz.page',
    children: [
      {
        id: 'login-container',
        type: 'smz.centered-container',
        children: [
          {
            id: 'login-card',
            type: 'smz.card',
            children: [
              {
                id: 'login-heading',
                type: 'smz.heading',
                props: {
                  title: 'Welcome back',
                  subtitle: 'Sign in',
                },
              },
              {
                id: 'login-form',
                type: 'smz.form',
                props: { formId: 'login-form' },
                children: [
                  {
                    id: 'email',
                    type: 'smz.field.email',
                    props: {
                      name: 'email',
                      label: 'Email',
                      validators: { required: true, email: true },
                    },
                  },
                  {
                    id: 'password',
                    type: 'smz.field.password',
                    props: {
                      name: 'password',
                      label: 'Password',
                      validators: { required: true },
                    },
                  },
                  {
                    id: 'rememberMe',
                    type: 'smz.field.checkbox',
                    props: {
                      name: 'rememberMe',
                      label: 'Remember me',
                      defaultValue: true,
                    },
                  },
                  {
                    id: 'submit',
                    type: 'smz.button',
                    props: {
                      label: 'Sign in',
                      variant: 'primary',
                      action: { type: 'submit', formId: 'login-form' },
                    },
                  },
                  {
                    id: 'forgot-password',
                    type: 'smz.link',
                    props: {
                      label: 'Forgot password?',
                      action: { type: 'navigate', to: '/forgot-password' },
                    },
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
};

describe('SmzJsonRendererComponent', () => {
  let fixture: ComponentFixture<SmzJsonRendererComponent>;

  it('buildSmzFormFromFormSubtree includes all field controls for the login fixture', () => {
    const formNode = validLoginSpec.root.children[0].children[0].children[1];
    const built = buildSmzFormFromFormSubtree(formNode);
    expect(built.groups[0].children.length).toBe(3);
  });

  beforeEach(async () => {
    const builder = new SmzUiBuilder()
      .disableDiagnostics()
      .setApplicationName('json-render-test')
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

    fixture = TestBed.createComponent(SmzJsonRendererComponent);
    fixture.componentRef.setInput('spec', validLoginSpec);
    fixture.detectChanges();
  });

  it('renders valid template with form fields', async () => {
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled: HTMLElement = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('[data-testid="smz-json-renderer-valid"]')).not.toBeNull();
    expect(compiled.querySelector('[data-testid="smz-json-form-login-form"]')).not.toBeNull();
    expect(compiled.textContent).toContain('Welcome back');
    expect(compiled.querySelector('smz-form-group')).not.toBeNull();
  });
});
