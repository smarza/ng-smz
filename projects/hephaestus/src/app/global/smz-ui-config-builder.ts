import { AuthClaimDefinitions, SmzLoader, SmzUiBuilder } from '@ngx-smz/core';
import { smzDialogsConfig } from './deprecated/smz-dialogs.config';
import { smzLayoutsConfig } from './deprecated/smz-layouts.config';
import { showUserCreationDialog } from '../ui/features/proteus/functions/show-user-creation-dialog';
import { SSO_AUTH_STATE_NAME, SsoAuthState, getSsoAuthInitialState } from '../ui/features/login-sso/states/sso-auth.state';
import { SSO_LOGIN_PATH } from '../ui/features/login-sso/sso.routes';
import { AUTHENTICATED_ROOT_PATH } from '../../routes';
import { getInitialProteusState, PROTEUS_STATE_NAME, ProteusState } from '../ui/features/proteus/state/proteus.state';
import { CustomUserTableBuilder } from './functions/custom-user-table-state';
import { getInitialPlantsState, PLANTS_STATE_NAME, PlantsState } from '../ui/features/home/state/plants/plants.state';
import { PlantsActions } from '../ui/features/home/state/plants/plants.actions';
import { hephaestusTheme } from '../app.theme';

export const UiBuilder: SmzUiBuilder = new SmzUiBuilder()
  .debugMode()
  .setApplicationName('GIANTS')
  .setTheme(hephaestusTheme)
  .setDialogsConfigManually(smzDialogsConfig)
  .layouts(smzLayoutsConfig)
    .setLoader(SmzLoader.SQUARE)
    .builder
  .authentication()
    .setLocalStoragePrefix('GIANTS_WEB')
    .mapAccessTokenData('rol', 'roles', 'array')
    .mapAccessTokenData('avatar', 'avatar', 'string')
    .mapAccessTokenData('tenant', 'tenant', 'string')
    .mapAccessTokenData('display-name', 'displayName', 'string')
    .mapAccessTokenData('has-tenant', 'hasTenant', 'boolean')
    .setTenantDisplayName('Domínio')
    .setAuthenticatedRoot(AUTHENTICATED_ROOT_PATH)
    .setNonAuthenticatedRoot(SSO_LOGIN_PATH) // SSO Customization
    .login()
      .useWindowsAuthentication()
      .allowSuperuser()
      .allowTenantSwitching()
      .authorization
    .builder
  .authorization()
    .allowMultipleRolesPerUser()
    .users()
      .customTable(CustomUserTableBuilder)
      .allowUserDeactivation()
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
  .errorsPage()
    .clearOnError()
    .allowGoToLogin()
    .builder
  .states()

  // PLANTS
  .addDatabase(PLANTS_STATE_NAME)
    .setState(PlantsState)
    .setClearFunction(getInitialPlantsState)
    .setLoadAction(PlantsActions.LoadAll)
    .state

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
