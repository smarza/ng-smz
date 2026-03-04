/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call -- BehaviorSubject(null), uniq() */
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzSvgState } from '../../modules/smz-svg/models/smz-svg';
import { SmzSvgFeatureBuilder } from './svg-feature';
import { BehaviorSubject } from 'rxjs';
import { SmzSvgDispatchBuilder } from './svg-dispatch';
import uniq from 'lodash-es/uniq';
import { SmzSvgWorldCoordinatesBuilder } from './svg-world-coordinates';
import { GlobalInjector } from '../../common/services/global-injector';

export class SmzSvgBuilder extends SmzBuilderUtilities<SmzSvgBuilder> {
  protected override that = this;
  private defaultConfig = GlobalInjector.config;
  public svgState: SmzSvgState = {
    isDebug: false,
    features: [],
    panZoom: {
      enabled: false,
      zoomMin: 1,
      zoomMax: 1
    },
    containerClass: '',
    container: {
      useWindowSize: true,
      width: 0,
      height: 0
    },
    worldCoordinates: {
      enabled: false,
      rootWidth: 0,
      rootHeight: 0,
      refPoints: []
    },
    dispatch: {
      zoomToId: new BehaviorSubject(null),
      zoomToPosition: new BehaviorSubject(null),
      draw: new BehaviorSubject(null),
      reset: new BehaviorSubject(null),
      setScopes: new BehaviorSubject(null)
    },
    scope: {
      all: [],
      current: []
    },
    init: {
      reset: true,
      afterInit: () => {}
    },
    performance: {
      zoomDebounce: 100,
      animationTime: 150
    }
  };

  constructor(state: SmzSvgState = null) {
    super();

    if (state !== null && state !== undefined) {
      this.svgState = state;
    }

  }

  public debugMode(): SmzSvgBuilder {
    this.svgState.isDebug = true;
    return this;
  }

  public setContainerStyles(styleClass: string): SmzSvgBuilder {
    this.svgState.containerClass = styleClass;
    return this;
  }

  public setContainerSize(width: number, height: number): SmzSvgBuilder {
    this.svgState.container.useWindowSize = false;
    this.svgState.container.width = width;
    this.svgState.container.height = height;
    return this;
  }

  public usePan(): SmzSvgBuilder {
    this.svgState.panZoom.enabled = true;
    this.svgState.panZoom.panning = true;
    return this;
  }

  public avoidResetOnInit(): SmzSvgBuilder {
    this.svgState.init.reset = false;
    return this;
  }

  public executeAfterInit(callback: () => void): SmzSvgBuilder {
    this.svgState.init.afterInit = callback;
    return this;
  }

  public setInitialScopes(scopes: string[]): SmzSvgBuilder {
    this.svgState.scope.current = scopes;
    return this;
  }

  public enhancePerformance(): SmzSvgBuilder {
    this.svgState.performance.zoomDebounce = 400;
    this.svgState.performance.animationTime = 50;
    return this;
  }

  public setZoomDebounce(milliseconds: number): SmzSvgBuilder {

    if (milliseconds >= 0) {
      throw new Error('You cannot set Zoom Debounce bellow zero');
    }

    this.svgState.performance.zoomDebounce = milliseconds;
    return this;
  }

  public setAnimationTime(milliseconds: number): SmzSvgBuilder {

    if (milliseconds >= 0) {
      throw new Error('You cannot set Animation Time bellow zero');
    }

    this.svgState.performance.animationTime = milliseconds;
    return this;
  }

  public useMouseZoom(min: number, max: number, factor?: number): SmzSvgBuilder {

    if (this.svgState.panZoom.pinchZoom) {
      throw new Error('You cannot use both mouse and touch zoom at the same time.');
    }

    this.svgState.panZoom.enabled = true;
    this.svgState.panZoom.zoomMin = min;
    this.svgState.panZoom.zoomMax = max;
    this.svgState.panZoom.wheelZoom = true;

    this.svgState.panZoom.zoomFactor = factor;

    return this;
  }

  public useTouchZoom(min: number, max: number): SmzSvgBuilder {

    if (this.svgState.panZoom.wheelZoom) {
      throw new Error('You cannot use both mouse and touch zoom at the same time.');
    }

    this.svgState.panZoom.enabled = true;
    this.svgState.panZoom.zoomMin = min;
    this.svgState.panZoom.zoomMax = max;
    this.svgState.panZoom.pinchZoom = true;

    return this;
  }

  public feature(): SmzSvgFeatureBuilder {
    return new SmzSvgFeatureBuilder(this, this.svgState);
  }

  public dispatch(): SmzSvgDispatchBuilder {
    return new SmzSvgDispatchBuilder(this, this.svgState);
  }

  public useWorldCoordinates(): SmzSvgWorldCoordinatesBuilder {
    return new SmzSvgWorldCoordinatesBuilder(this, this.svgState);
  }

  public build(): SmzSvgState {

    const all = [];

    this.svgState.features
      .filter(x => x.scopes !== null && x.scopes !== undefined)
      .map(x => x.scopes)
      .forEach((scopes) => {
        all.push(...scopes);
      });

    this.svgState.scope.all = uniq(all);

    if (this.svgState.isDebug) {
      // eslint-disable-next-line no-console -- debug only
      console.log(this.svgState);
    }

    return this.svgState;
  }

}
