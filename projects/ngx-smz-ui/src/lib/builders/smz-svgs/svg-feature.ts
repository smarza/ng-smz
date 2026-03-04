
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzSvgBuilder } from './svg-builder';
import { SmzSvgPin, SmzSvgRoot, SmzSvgState } from '../../modules/smz-svg/models/smz-svg';
import { SmzSvgPinBuilder, SmzSvgRootBuilder } from './svg-features';

export class SmzSvgFeatureBuilder extends SmzBuilderUtilities<SmzSvgFeatureBuilder> {
  protected override that = this;
  constructor(private svgBuilderRef: SmzSvgBuilder, private svgStateRef: SmzSvgState) {
    super();

    if (this.svgBuilderRef.svgState.isDebug) {
      // this._feature.container.styles += ' border-dashed border-2 border-violet-500';
    }
  }

  public root(svgData: string, width: number, height: number): SmzSvgRootBuilder {

    const newFeature: SmzSvgRoot = {
      _element: null,
      _childrenIds: [],
      _visible: true,
      id: `${this.svgStateRef.features.length}`,
      type: 'root',
      width,
      height,
      svgData,
      dynamicBuild: { callback: null },
      position: { x: 0, y: 0 },
      anchor: 'root',
      adaptative: {
        enabled: false,
      },
      tooltip: {
        enabled: false
      },
      color: null,
      stroke: null,
      transform: null,
      styleClass: null,
      highlight: {
        enabled: false,
        color: null
      },
      click: {
        enabled: false,
        navigate: false,
        callback: null
      },
      dbClick: {
        enabled: false,
        navigate: false,
        callback: null
      },
      focus: {
        zoom: 0.7
      },
      data: null,
      scopes: null,
      isDisabled: false
    };

    this.svgStateRef.features.push(newFeature);

    this.svgStateRef.worldCoordinates.rootWidth = width;
    this.svgStateRef.worldCoordinates.rootHeight = height;

    return new SmzSvgRootBuilder(this, newFeature, this.svgBuilderRef);
  }

  public pin(svgData: string, width: number): SmzSvgPinBuilder {

    const newFeature: SmzSvgPin = {
      _element: null,
      _childrenIds: [],
      _visible: true,
      id: `${this.svgStateRef.features.length}`,
      type: 'pin',
      width,
      svgData,
      dynamicBuild: { callback: null },
      position: { x: 0, y: 0 },
      anchor: this.svgBuilderRef.svgState.worldCoordinates.enabled ? 'world' : 'root',
      adaptative: {
        enabled: false
      },
      tooltip: {
        enabled: false
      },
      color: null,
      stroke: null,
      transform: null,
      styleClass: null,
      highlight: {
        enabled: false,
        color: null
      },
      click: {
        enabled: false,
        navigate: false,
        callback: null
      },
      dbClick: {
        enabled: false,
        navigate: false,
        callback: null
      },
      focus: {
        zoom: 0.7
      },
      data: null,
      scopes: [],
      isDisabled: false
    };

    this.svgStateRef.features.push(newFeature);

    return new SmzSvgPinBuilder(this, newFeature, this.svgBuilderRef);
  }

  public get svg(): SmzSvgBuilder {
    return this.svgBuilderRef;
  }
}
