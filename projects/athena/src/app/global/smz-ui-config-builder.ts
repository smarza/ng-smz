import { AuthClaimDefinitions, SmzLoader, SmzUiBuilder, nameof, UserData } from '@ngx-smz/core';
import { smzDialogsConfig } from './deprecated/smz-dialogs-config';
import { smzLayoutsConfig } from './deprecated/smz-layouts-config';
import { AUTHENTICATED_ROOT_PATH } from '../../routes';
import { SSO_LOGIN_PATH } from '../ui/features/login-sso/sso.routes';
import { SSO_AUTH_STATE_NAME, SsoAuthState, getSsoAuthInitialState } from '../ui/features/login-sso/states/sso-auth.state';
import { CustomUserTableBuilder } from '../ui/features/proteus/functions/custom-user-table-state';
import { showUserCreationDialog } from '../ui/features/proteus/functions/show-user-creation-dialog';
import { PROTEUS_STATE_NAME, ProteusState, getInitialProteusState } from '../ui/features/proteus/state/proteus.state';
import { athenaTheme } from '../app.theme';

export const UiBuilder: SmzUiBuilder = new SmzUiBuilder()
  .setApplicationName('ATHENA')
  .setLocale('pt-BR')
  .setTheme(athenaTheme)
  // Visual theme editor (development builds only), opened by the topbar button (`Topbar.showThemeEditor`).
  .enableThemeEditor({ themeFile: 'projects/athena/src/app/app.theme.ts', themeExport: 'athenaTheme' })
  .setDialogsConfigManually(smzDialogsConfig)
  .layouts(smzLayoutsConfig)
    .setLoader(SmzLoader.SQUARE)
    .builder
  .httpBehaviors()
    .useErrorHandlingAsToast()
    // Necessário para tratamento de erros com APIs migradas para .NET10
    .useRfc9110ProblemDetails()
    .builder
  .authentication()
    .setLocalStoragePrefix('athena')
    .mapAccessTokenData('rol', 'roles', 'array')
    .mapAccessTokenData('avatar', nameof<UserData>('avatar'), 'string')
    .mapAccessTokenData('tenant', nameof<UserData>('tenant'), 'string')
    .mapAccessTokenData('display-name', nameof<UserData>('displayName'), 'string')
    .mapAccessTokenData('has-tenant', nameof<UserData>('hasTenant'), 'boolean')
    .setTenantDisplayName('Domínio')
    .setAuthenticatedRoot(AUTHENTICATED_ROOT_PATH)
    .setNonAuthenticatedRoot(SSO_LOGIN_PATH) // SSO Customization
    .login()
      .useWindowsAuthentication()
      .allowSuperuser()
      .allowTenantSwitching()
      .keepRouteOnTenantSwitch()
      .authorization
    .builder
  .authorization()
    .allowMultipleRolesPerUser()
    .setMenuLabel('Administrativo')
    .users()
      .customTable(CustomUserTableBuilder)
      .allowUserDeletion()
      .addButtons()
        .item('Criar Usuário')
          .hasClaimAccess(AuthClaimDefinitions.MANAGE_USERS)
          .setCallback(() => showUserCreationDialog())
          .menu
        .back
      .authorization
    .roles().authorization
    .claims().authorization
    .tenants().authorization
    .builder
  .tables()
    .setExportApiRelativeUrl('table-exporter', 'generate-tables')
    .builder
  .notifications()
    .setUpdateRate(30000)
    .setItemsPerPage(5)
    .setPagination([5])
    .setZIndex(999)
    .builder
  .errorsPage()
    .clearOnError()
    .allowGoToLogin()
    .builder
  .states()

    // PROTEUS
    .addFeature(PROTEUS_STATE_NAME)
      .setState(ProteusState)
      .setClearFunction(getInitialProteusState)
      .state

    // SSO Customization
    .addFeature(SSO_AUTH_STATE_NAME)
      .setState(SsoAuthState)
      .setClearFunction(getSsoAuthInitialState)
      .state

    .builder;