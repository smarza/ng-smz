export class SmzUiGuideBaseStylesBuilder<TSelf, TBuilder> {
  protected that: TSelf;
  constructor(private builderRef: TBuilder, private stylesRef: { styleClass: string }) {
  }

  public override(styleClass: string): TSelf {
    this.stylesRef.styleClass = styleClass;
    return this.that;
  }

  public darker(): TSelf {
    this.stylesRef.styleClass += ' bg-black/60';
    return this.that;
  }

  public blurry(): TSelf {
    this.stylesRef.styleClass += ' backdrop-blur-sm';
    return this.that;
  }

  public lighter(): TSelf {
    this.stylesRef.styleClass += ' backdrop-brightness-110';
    return this.that;
  }

  public grayscale(): TSelf {
    this.stylesRef.styleClass += ' bg-white mix-blend-saturation';
    return this.that;
  }

}
