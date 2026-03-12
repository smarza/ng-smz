/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call -- cloneDeep, validationSelectors */
import { Store } from '@ngxs/store';
import { cloneDeep } from 'lodash-es';
import { GlobalInjector } from '../../common/services/global-injector';
import { SmzUiGuidesStep } from '../../standalones/smz-ui-guides/models/smz-ui-guides-state';
import { SmzUiGuidesBuilder } from './ui-guides-builder';

export class SmzUiGuidesStepBuilder {
  private stepRef: SmzUiGuidesStep;
  private canAccess = true;
  constructor(private builderRef: SmzUiGuidesBuilder, private elementId: string) {

    this.stepRef = {
      ...cloneDeep(this.builderRef.defaultStepRef),
      number: this.builderRef.guidesState.steps.length + 1,
      elementId,
    };

  }

  public forClaim(claim: string): SmzUiGuidesStepBuilder {
    const store: Store = GlobalInjector.instance.get(Store);
    const validationSelectors = GlobalInjector.config.rbkUtils.authorization.validationSelectors;

    this.canAccess = store.selectSnapshot(validationSelectors.hasClaimAccess(claim));
    return this;
  }

  public notForClaim(claim: string): SmzUiGuidesStepBuilder {
    const store: Store = GlobalInjector.instance.get(Store);
    const validationSelectors = GlobalInjector.config.rbkUtils.authorization.validationSelectors;

    this.canAccess = !store.selectSnapshot(validationSelectors.hasClaimAccess(claim));
    return this;
  }

  public forClaims(canAccessClaims: string[]): SmzUiGuidesStepBuilder {
    const store: Store = GlobalInjector.instance.get(Store);
    const validationSelectors = GlobalInjector.config.rbkUtils.authorization.validationSelectors;

    this.canAccess = store.selectSnapshot(validationSelectors.hasGroupOfClaimAccess(canAccessClaims));
    return this;
  }

  public setTitle(title: string): SmzUiGuidesStepBuilder {
    this.stepRef.title = title;
    return this;
  }

  public setContent(content: string): SmzUiGuidesStepBuilder {
    this.stepRef.content = content;
    return this;
  }

  public setStyles(styleClass: string): SmzUiGuidesStepBuilder {
    this.stepRef.style.styleClass = styleClass;
    return this;
  }

  public setWidth(width: string): SmzUiGuidesStepBuilder {
    this.stepRef.size.width = width;
    return this;
  }

  public setHeight(height: string): SmzUiGuidesStepBuilder {
    this.stepRef.size.height = height;
    return this;
  }

  public offsetX(percentage: number): SmzUiGuidesStepBuilder {
    this.stepRef.alignment.offsetX = percentage;
    return this;
  }

  public offsetY(percentage: number): SmzUiGuidesStepBuilder {
    this.stepRef.alignment.offsetY = percentage;
    return this;
  }

  public horizontal(): SmzUiGuidesStepBuilder {
    this.stepRef.alignment.offsetX = 50;
    return this;
  }

  public vertical(): SmzUiGuidesStepBuilder {
    this.stepRef.alignment.offsetY = 50;
    return this;
  }

  public disableHighlight(): SmzUiGuidesStepBuilder {
    this.stepRef.highlight.enabled = false;
    return this;
  }

  public setHighlightMargin(margin: number): SmzUiGuidesStepBuilder {
    this.stepRef.highlight.margin = margin;
    return this;
  }

  public get step(): SmzUiGuidesBuilder {

    if (this.canAccess) {
      this.builderRef.guidesState.steps.push(this.stepRef);
    }

    return this.builderRef;
  }
}
