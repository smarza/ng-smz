import { SmzCardsSource } from '../../modules/smz-cards/models/smz-cards-state';
import { SmzCardsBuilder } from './state-builder';
import { Observable } from 'rxjs';
import { Store } from '@ngxs/store';
import { GlobalInjector } from '../../common/services/global-injector';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';

export class SmzCardsSourcesBuilder<TItem> extends SmzBuilderUtilities<SmzCardsSourcesBuilder<TItem>> {
  protected override that = this;
  constructor(private cardsBuilderRef: SmzCardsBuilder<TItem>) {
    super();
    if (this.cardsBuilderRef.cardsState.items$ !== null && this.cardsBuilderRef.cardsState.items$ !== undefined) {
      throw Error('You can\'t call sources() after setSource().');
    }
  }

  public addSource(items$: Observable<TItem[]>, label: string): SmzCardsSourceBuilder<TItem> {
    return new SmzCardsSourceBuilder<TItem>(this.cardsBuilderRef, this, items$, label);
  }

  public get cards(): SmzCardsBuilder<TItem> {
    return this.cardsBuilderRef;
  }
}

export class SmzCardsSourceBuilder<TItem> {
  private sourceData: SmzCardsSource<TItem>;
  private allowed: string[] = [];
  private restricted: string[] = [];

  constructor(protected cardsBuilderRef: SmzCardsBuilder<TItem>, protected sourcesBuilderRef: SmzCardsSourcesBuilder<TItem>, items$: Observable<TItem[]>, label: string) {
    this.sourceData = {
      items$,
      isDefault: this.cardsBuilderRef.cardsState.sources.length === 0,
      label,
    };
  }

  public setAsDefault(): SmzCardsSourceBuilder<TItem> {
    this.cardsBuilderRef.cardsState.sources.forEach((x: SmzCardsSource<TItem>) => { x.isDefault = false; });
    this.sourceData.isDefault = true;
    return this;
  }

  public allowTo(allowedClaim: string): SmzCardsSourceBuilder<TItem> {
    this.allowed.push(allowedClaim);
    return this;
  }

  public restrictTo(restrictedClaim: string): SmzCardsSourceBuilder<TItem> {
    this.restricted.push(restrictedClaim);
    return this;
  }

  public get source(): SmzCardsSourcesBuilder<TItem> {

    if (this.allowed.length === 0 && this.restricted.length === 0) {
      this.cardsBuilderRef.cardsState.sources.push(this.sourceData);
    }
    else {
      const store = GlobalInjector.instance.get(Store) as Store;
      const validationSelectors = GlobalInjector.config.rbkUtils.authorization.validationSelectors as { hasGroupOfClaimAccess: (claims: string[]) => unknown };

      const isAllow = store.selectSnapshot(validationSelectors.hasGroupOfClaimAccess(this.allowed as string[]) as never) as boolean;
      const isBlocked = store.selectSnapshot(validationSelectors.hasGroupOfClaimAccess(this.restricted as string[]) as never) as boolean;

      if (!isBlocked && isAllow) {

        if (this.cardsBuilderRef.cardsState.isDebug) {
          // console.log('User has access');
          // console.log('allowed: ', this.allowed);
          // console.log('restricted', this.restricted);
        }

        this.cardsBuilderRef.cardsState.sources.push(this.sourceData);
      }
      else {

        if (this.cardsBuilderRef.cardsState.isDebug) {
          // console.log('User doesn\'t have access');
          // console.log('allowed: ', this.allowed);
          // console.log('restricted', this.restricted);
        }

      }
    }

    return this.sourcesBuilderRef;
  }

}
