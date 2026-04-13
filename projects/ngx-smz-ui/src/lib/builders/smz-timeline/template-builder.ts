import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzTimelineBuilder } from './state-builder';
import { SmzTimelineMarker, SmzTimelineView } from '../../modules/smz-timeline/models/smz-timeline-state';

/** Literal class strings so Tailwind JIT can emit margin utilities used by addGap. */
const smzTimelineEventGapClassBySpacingScale: Record<2 | 4 | 6 | 8 | 10 | 12, string> = {
  2: ' mb-2 block ',
  4: ' mb-4 block ',
  6: ' mb-6 block ',
  8: ' mb-8 block ',
  10: ' mb-10 block ',
  12: ' mb-12 block ',
};

export class SmzTimelineViewBuilder<T> extends SmzBuilderUtilities<SmzTimelineViewBuilder<T>> {
  protected override that = this;
  private viewStylesRef = {
    timeline: '',
    event: ''
  };
  constructor(
    private builderRef: SmzTimelineBuilder<T>,
    private viewDataRef: SmzTimelineView,
    private layoutRef: 'vertical' | 'horizontal'
  ) {
    super();
    this.viewDataRef.layout = this.layoutRef;
  }

  public setLayout(layout: 'vertical' | 'horizontal'): SmzTimelineViewBuilder<T> {
    this.viewDataRef.layout = layout;
    return this;
  }

  public styleEvent(styleClass: string): SmzTimelineViewBuilder<T> {
    this.viewDataRef.styleClass.event = styleClass;
    return this;
  }

  public styleTimeline(styleClass: string): SmzTimelineViewBuilder<T> {
    this.viewDataRef.styleClass.timeline = styleClass;
    return this;
  }

  public addGap(gap: 2 | 4 | 6 | 8 | 10 | 12 = 8): SmzTimelineViewBuilder<T> {
    this.viewStylesRef.event = smzTimelineEventGapClassBySpacingScale[gap];
    return this;
  }

  public setAlign(align: 'left' | 'right' | 'top' | 'botttom' | 'alternate'): SmzTimelineViewBuilder<T> {
    this.viewDataRef.align = align;

    if (align === 'alternate') {
      this.viewStylesRef.timeline = ' mobile-timeline ';
    }

    return this;
  }


  public get timeline(): SmzTimelineBuilder<T> {
    this.viewDataRef.styleClass.event = this.viewDataRef.styleClass.event + this.viewStylesRef.event;
    this.viewDataRef.styleClass.timeline = this.viewDataRef.styleClass.timeline + this.viewStylesRef.timeline;
    return this.builderRef;
  }
}

export class SmzTimelineMarkerBuilder<T> extends SmzBuilderUtilities<SmzTimelineMarkerBuilder<T>> {
  protected override that = this;
  constructor(private builderRef: SmzTimelineBuilder<T>, private markerDataRef: SmzTimelineMarker) {
    super();
  }

  public style(styleClass: string): SmzTimelineMarkerBuilder<T> {
    this.markerDataRef.styleClass = styleClass;
    return this;
  }

  public setIcon(icon: string): SmzTimelineMarkerBuilder<T> {
    this.markerDataRef.icon = icon;
    return this;
  }


  public get timeline(): SmzTimelineBuilder<T> {
    return this.builderRef;
  }
}