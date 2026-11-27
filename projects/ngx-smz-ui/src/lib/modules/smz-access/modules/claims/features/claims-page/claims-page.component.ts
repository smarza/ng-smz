/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Store } from '@ngxs/store';
import { Observable } from 'rxjs/internal/Observable';
import { SmzTableState } from '../../../../../smz-tables/models/table-state';
import { ClaimDetails } from '../../../../models/claim-details';
import { ClaimsSelectors } from '../../../../state/claims/claims.selectors';
import { SmzDialogsService } from '../../../../../smz-dialogs/services/smz-dialogs.service';
import { SmzTableBuilder } from '../../../../../../builders/smz-tables/state-builder';
import { UpdateClaimDialog } from '../../functions/update-claim-dialog';
import { Confirmable } from '../../../../../smz-dialogs/decorators/confirmable.decorator';
import { ClaimsActions } from '../../../../state/claims/claims.actions';
import { CreateClaimDialog } from '../../functions/create-claim-dialog';
import { AuthClaimDefinitions } from '../../../../models/auth-claim-definitions';
import { GlobalInjector } from '../../../../../../common/services/global-injector';

@Component({
  selector: 'app-claims-page',
  templateUrl: 'claims-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class ClaimsPageComponent implements OnInit {
  public claims$: Observable<ClaimDetails[]>;
  public tableState: SmzTableState = this.buildTableState();
  constructor(private store: Store, private dialogs: SmzDialogsService) {
    const validationSelectors = GlobalInjector.config.rbkUtils.authorization.validationSelectors;
    const canOverideClaimProtection = this.store.selectSnapshot(validationSelectors.hasClaimAccess(AuthClaimDefinitions.CHANGE_CLAIM_PROTECTION)) as boolean;
    this.claims$ = this.store.select(canOverideClaimProtection ? ClaimsSelectors.all : ClaimsSelectors.allUnprotected);
  }

  public ngOnInit(): void {
  }

  public buildTableState(): SmzTableState {
    const validationSelectors = GlobalInjector.config.rbkUtils.authorization.validationSelectors;
    const canOverideClaimProtection = this.store.selectSnapshot(validationSelectors.hasClaimAccess(AuthClaimDefinitions.CHANGE_CLAIM_PROTECTION)) as boolean;

    return new SmzTableBuilder<ClaimDetails>()
      .setTitle('Gerenciar Permissões de Acesso')
      .enableClearFilters()
      .enableGlobalFilter()
      .useStrippedStyle()
      .setSize('regular')
      .menu()
        .item('Renomear')
          .setCallback((claim: ClaimDetails) => this.dialogs.open(UpdateClaimDialog(claim)))
          .menu
        .item('Proteger', 'fa-solid fa-lock text-ui-access-icon-danger')
          .setVisibilityRule((claim: ClaimDetails): boolean => (!claim.isProtected && canOverideClaimProtection))
          .setCallback((claim: ClaimDetails) => this.store.dispatch(new ClaimsActions.Protect({id: claim.id})))
          .menu
        .item('Desproteger', 'fa-solid fa-lock-open text-ui-access-icon-success')
          .setVisibilityRule((claim: ClaimDetails): boolean => (claim.isProtected && canOverideClaimProtection))
          .setCallback((claim: ClaimDetails) => this.store.dispatch(new ClaimsActions.Unprotect({id: claim.id})))
          .menu
        .separator()
        .item('Excluir', 'fa-solid fa-trash')
          .setActivationRule((claim: ClaimDetails) => claim.isProtected)
          .setCallback((claim: ClaimDetails) => this.showDeleteConfirmation(claim))
          .menu
        .table
      .columns()
        .icon('isProtected', 'Proteção', '7em')
          .addIconConfiguration('fa-solid fa-lock text-ui-access-icon-danger text-ui-access-icon-size leading-ui-access-icon', true)
          .addIconConfiguration('fa-solid fa-lock-open text-ui-access-icon-success text-ui-access-icon-size leading-ui-access-icon', false)
          .columns
        .text('description', 'Nome')
          .columns
        .table
      .build();
  }

  @Confirmable('Tem certeza de que deseja excluir essa permissão de acesso ?', 'Atenção', true)
  public showDeleteConfirmation(claim: ClaimDetails): void {
    this.store.dispatch(new ClaimsActions.Delete(claim.id));
  }

  public showCreationDialog(): void {
    this.dialogs.open(CreateClaimDialog());
  }

}