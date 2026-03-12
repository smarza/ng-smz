import { SmzUiGuideBaseStylesBuilder } from './base-styles-builder';
import { SmzUiGuidesBuilder } from './ui-guides-builder';

export class SmzUiGuidesCustomStylesBuilder {
  constructor(private builderRef: SmzUiGuidesBuilder) {
  }

  public overlay(): SmzUiGuidesOverlayStylesBuilder {
    return new SmzUiGuidesOverlayStylesBuilder(this);
  }

  public blend(): SmzUiGuidesBlendStylesBuilder {
    return new SmzUiGuidesBlendStylesBuilder(this);
  }

  public highlight(): SmzUiGuidesHighlightStylesBuilder {
    return new SmzUiGuidesHighlightStylesBuilder(this);
  }

  public get customStyles(): SmzUiGuidesBuilder {

    return this.builderRef;
  }

}


export class SmzUiGuidesOverlayStylesBuilder extends SmzUiGuideBaseStylesBuilder<SmzUiGuidesOverlayStylesBuilder, SmzUiGuidesCustomStylesBuilder> {
  constructor(private customBuilderRef: SmzUiGuidesCustomStylesBuilder) {
    super(customBuilderRef, customBuilderRef.customStyles.guidesState.styleClass.overlay);
    this.that = this;
  }

  public get overlay(): SmzUiGuidesCustomStylesBuilder {
    return this.customBuilderRef;
  }

}

export class SmzUiGuidesBlendStylesBuilder extends SmzUiGuideBaseStylesBuilder<SmzUiGuidesBlendStylesBuilder, SmzUiGuidesCustomStylesBuilder> {
  constructor(private customBuilderRef: SmzUiGuidesCustomStylesBuilder) {
    super(customBuilderRef, customBuilderRef.customStyles.guidesState.styleClass.blend);
    this.that = this;
  }

  public get blend(): SmzUiGuidesCustomStylesBuilder {
    return this.customBuilderRef;
  }

}

export class SmzUiGuidesHighlightStylesBuilder extends SmzUiGuideBaseStylesBuilder<SmzUiGuidesHighlightStylesBuilder, SmzUiGuidesCustomStylesBuilder> {
  constructor(private customBuilderRef: SmzUiGuidesCustomStylesBuilder) {
    super(customBuilderRef, customBuilderRef.customStyles.guidesState.styleClass.highlight);
    this.that = this;
  }

  public get highlight(): SmzUiGuidesCustomStylesBuilder {
    return this.customBuilderRef;
  }

}