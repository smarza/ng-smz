import { Container, Element } from '@svgdotjs/svg.js';
import { SmzSvgPin, SmzSvgRoot, SmzSvgAnchorTypes, SmzSvgBaseFeature } from '../../modules/smz-svg/models/smz-svg';
import { SmzSvgBaseFeatureBuilder } from './svg-base-feature';
import { SmzSvgBuilder } from './svg-builder';
import { SmzSvgFeatureBuilder } from './svg-feature';


export class SmzSvgRootBuilder extends SmzSvgBaseFeatureBuilder<SmzSvgRootBuilder> {
  protected override that = this;
  constructor(
    public override featureBuilderRef: SmzSvgFeatureBuilder,
    public override featureRef: SmzSvgRoot,
    public override svgBuilderRef: SmzSvgBuilder
  ) {
    super(featureBuilderRef, featureRef, svgBuilderRef);
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- reserved for override
  public overrideContainerStyles(_styleClass: string): SmzSvgRootBuilder {
    // this.feature.root.container.styles = styleClass;
    return this.that;
  }

  public override get feature(): SmzSvgFeatureBuilder {
    return this.featureBuilderRef;
  }

}

export class SmzSvgPinBuilder extends SmzSvgBaseFeatureBuilder<SmzSvgPinBuilder> {
  protected override that = this;
  constructor(
    public override featureBuilderRef: SmzSvgFeatureBuilder,
    public override featureRef: SmzSvgPin,
    public override svgBuilderRef: SmzSvgBuilder
  ) {
    super(featureBuilderRef, featureRef, svgBuilderRef);
  }

  public setPosition(x: number, y: number): SmzSvgPinBuilder {

    if (this.svgBuilderRef.svgState.worldCoordinates.enabled) {
      throw new Error('You need to call \'setCoordinates\' to register the position while using world coordinates');
    }

    this.featureRef.position.x = x;
    this.featureRef.position.y = y;
    return this.that;
  }

  public setCoordinates(latitude: number, longitude: number): SmzSvgPinBuilder {

    if (!this.svgBuilderRef.svgState.worldCoordinates.enabled) {
      throw new Error('You need to enable world coordinates to call \'setCoordinates\'');
    }

    this.featureRef.position.x = longitude;
    this.featureRef.position.y = latitude;
    return this.that;
  }

  public setDynamicBuild(callback: (rootContainer: Container, feature: SmzSvgBaseFeature) => Element): SmzSvgPinBuilder {
    this.featureRef.dynamicBuild.callback = callback;
    return this.that;
  }

  public setAnchor(anchor: SmzSvgAnchorTypes): SmzSvgPinBuilder {

    if (this.svgBuilderRef.svgState.worldCoordinates.enabled && anchor !== 'world') {
      throw new Error('You cannot set anchor diferent of \'world\' while using world coordinates');
    }

    this.featureRef.anchor = anchor;
    return this.that;
  }

  public override setColor(color: string): SmzSvgPinBuilder {
    this.featureRef.color = color;
    return this.that;
  }

}