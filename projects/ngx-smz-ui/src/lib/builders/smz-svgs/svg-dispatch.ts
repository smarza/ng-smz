
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzSvgBuilder } from './svg-builder';
import { SmzSvgState } from '../../modules/smz-svg/models/smz-svg';

export class SmzSvgDispatchBuilder extends SmzBuilderUtilities<SmzSvgDispatchBuilder> {
  protected override that = this;
  constructor(private svgBuilderRef: SmzSvgBuilder, private svgStateRef: SmzSvgState) {
    super();

    if (this.svgBuilderRef.svgState.isDebug) {
      // this._feature.container.styles += ' border-dashed border-2 border-violet-500';
    }
  }

  public panToId(): SmzSvgDispatchBuilder {
    return this.that;
  }


  public get svg(): SmzSvgBuilder {
    return this.svgBuilderRef;
  }
}
