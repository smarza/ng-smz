import { SmzLoader, SmzUiBuilder } from '@ngx-smz/core';
import { smzDialogsConfig } from './smz-config';
import { smzLayoutsConfig } from './smz-layouts.config';
import { demosTheme } from '../app.theme';

export const UiBuilder: SmzUiBuilder = new SmzUiBuilder()
  .httpBehaviors()
    .useErrorHandlingAsToast()
    .useRfc9110ProblemDetails()
    .builder
  .setApplicationName('Demos')
  .setTheme(demosTheme)
  // Visual theme editor (development builds only): the button sits in the demos header.
  .enableThemeEditor({ storageKey: 'demos', themeFile: 'projects/demos/src/app/app.theme.ts', themeExport: 'demosTheme' })
  // End-user theme: what a user of the app may change, shown by the page /appearance. Nothing is applied until a preference is stored.
  .enableEndUserTheme({ storageKey: 'demos', tokens: ['color.primary.default', 'radius.control', 'density', 'scale'] })
  .setDialogsConfigManually(smzDialogsConfig)
  .disableDiagnostics()
  .setLocale('pt-BR')
  .layouts(smzLayoutsConfig)
  .setLoader(SmzLoader.CUBE)
  .builder
  .authentication()
    .setLocalStoragePrefix('demos')
    .setAuthenticatedRoot('/login-return')
    .setNonAuthenticatedRoot('/login-return/login')
    .returnToAttemptedRoute()
    .builder
  .notifications()
    .setUpdateRate(60000)
    .setItemsPerPage(5)
    .setPagination([5, 10])
    .setZIndex(2000)
    .setWidth('28rem')
    .builder;
