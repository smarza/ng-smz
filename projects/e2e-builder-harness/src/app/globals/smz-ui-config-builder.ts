import { SmzLoader, SmzUiBuilder } from '@ngx-smz/core';
import { smzDialogsConfig } from './smz-config';
import { smzLayoutsConfig } from './smz-layouts.config';

export const HarnessUiBuilder: SmzUiBuilder = new SmzUiBuilder()
  .httpBehaviors()
  .useErrorHandlingAsToast()
  .useRfc9110ProblemDetails()
  .builder
  .setApplicationName('E2E builder harness')
  .setDialogsConfigManually(smzDialogsConfig)
  .disableDiagnostics()
  .setLocale('pt-BR')
  .layouts(smzLayoutsConfig)
  .setLoader(SmzLoader.CUBE)
  .builder
  .authentication()
  .builder;
