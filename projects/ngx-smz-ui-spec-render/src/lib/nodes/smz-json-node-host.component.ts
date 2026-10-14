import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, forwardRef, input, output, signal } from '@angular/core';
import { NgxSmzFormsModule } from '@ngx-smz/core';

import { getRendererCatalogCategoryForKind } from '../registry/node-registry';
import type { SmzRenderContext } from '../render-context/smz-render-context';
import type { JsonRenderTreeNode } from '../types/json-render-spec.types';
import { isDeclarativeFieldNodeType as isDeclarativeFieldProtocolNodeType } from './fields/field-node-types';
import {
  smzJsonCardHostClass,
  smzJsonCardHorizontalAlignClass,
  smzJsonCardWideHostClass,
  smzJsonCenteredContainerHostClass,
  smzJsonHeadingHostClass,
  smzJsonHeadingTextAlignClass,
  smzJsonPageHostClass,
  smzJsonRowAlignClass,
  smzJsonRowGapClass,
  smzJsonRowHostClass,
  smzJsonStackHostClass,
  smzJsonTagToneClassList,
  smzJsonTextBodyClass,
  smzJsonTextDangerClass,
  smzJsonTextEmphasisClass,
  smzJsonTextMetaClass,
  smzJsonTextMutedClass,
} from './layout/layout-host-classes';
import { resolveSmzJsonDialogWidthRem } from './smz-json-dialog-presets';
import { SmzDialogComponent } from '@ngx-smz/ui-kit';

@Component({
  selector: 'smz-json-node-host',
  standalone: true,
  imports: [
    CommonModule,
    NgxSmzFormsModule,
    SmzDialogComponent,
    forwardRef(() => SmzJsonNodeHostComponent),
  ],
  templateUrl: './smz-json-node-host.component.html',
  styleUrl: './smz-json-node-host.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SmzJsonNodeHostComponent {
  public readonly node = input.required<JsonRenderTreeNode>();

  public readonly context = input.required<SmzRenderContext>();

  /**
   * Emits when a node kind is not registered for this renderer (**FR-015** structured failure path).
   */
  public readonly renderFailure = output<{ readonly nodeId: string; readonly nodeType: string }>();

  protected readonly dialogVisible = signal(true);

  constructor() {
    effect(() => {
      const currentNode = this.node();
      const kind = currentNode.type;

      if (isDeclarativeFieldProtocolNodeType(kind)) {
        return;
      }

      if (getRendererCatalogCategoryForKind(kind) !== undefined) {
        return;
      }

      queueMicrotask(() => {
        this.renderFailure.emit({ nodeId: currentNode.id, nodeType: kind });
      });
    });

    effect(() => {
      const currentNode = this.node();

      if (currentNode.type !== 'Dialog') {
        return;
      }

      const startVisible = currentNode.props?.['startVisible'];

      this.dialogVisible.set(startVisible !== false);
    });
  }

  protected readonly pageClass = smzJsonPageHostClass;

  protected readonly centeredClass = smzJsonCenteredContainerHostClass;

  protected readonly stackClass = smzJsonStackHostClass;

  protected readonly headingClassList = computed((): string => {
    const props = this.node().props;
    const textAlign = smzJsonHeadingTextAlignClass(props?.['textAlign']);
    const segments = textAlign === '' ? [smzJsonHeadingHostClass] : [smzJsonHeadingHostClass, textAlign];

    return segments.join(' ');
  });

  protected readonly cardClassList = computed((): string => {
    const props = this.node().props;
    const width = props?.['width'];
    const base = width === 'lg' ? smzJsonCardWideHostClass : smzJsonCardHostClass;
    const horizontalAlign = smzJsonCardHorizontalAlignClass(props?.['horizontalAlign']);
    const segments = horizontalAlign === '' ? [base] : [base, horizontalAlign];

    return segments.join(' ');
  });

  protected readonly rowClassList = computed((): string => {
    const gap = smzJsonRowGapClass(this.node().props?.['gap']);
    const align = smzJsonRowAlignClass(this.node().props?.['align']);

    return `${smzJsonRowHostClass} ${gap} ${align}`;
  });

  protected readonly tagLabel = computed((): string => {
    const label = this.node().props?.['label'];

    if (typeof label === 'string') {
      return label;
    }

    return '';
  });

  protected readonly tagIcon = computed((): string | undefined => {
    const icon = this.node().props?.['icon'];

    if (typeof icon !== 'string' || icon === '') {
      return undefined;
    }

    return icon;
  });

  protected readonly tagClassList = computed((): string => smzJsonTagToneClassList(this.node().props?.['tone']));

  protected readonly textParagraphClass = computed((): string => {
    const props = this.node().props ?? {};
    const variant = props['variant'];
    const flexGrow = props['flexGrow'] === true;
    let base = smzJsonTextBodyClass;

    if (variant === 'muted') {
      base = smzJsonTextMutedClass;
    }
    else if (variant === 'emphasis') {
      base = smzJsonTextEmphasisClass;
    }
    else if (variant === 'danger') {
      base = smzJsonTextDangerClass;
    }
    else if (variant === 'meta') {
      base = smzJsonTextMetaClass;
    }

    if (flexGrow) {
      return `${base} min-w-0 flex-1`;
    }

    return base;
  });

  protected readonly pageTitle = computed((): string | undefined => {
    const title = this.node().props?.['title'];

    if (typeof title !== 'string' || title === '') {
      return undefined;
    }

    return title;
  });

  protected readonly headingTitle = computed((): string => {
    const title = this.node().props?.['title'];

    if (typeof title === 'string' && title !== '') {
      return title;
    }

    return '';
  });

  protected readonly headingSubtitle = computed((): string | undefined => {
    const subtitle = this.node().props?.['subtitle'];

    if (typeof subtitle !== 'string' || subtitle === '') {
      return undefined;
    }

    return subtitle;
  });

  protected readonly textBody = computed((): string => {
    const props = this.node().props ?? {};
    const body = props['body'];
    const text = props['text'];

    if (typeof body === 'string') {
      return body;
    }

    if (typeof text === 'string') {
      return text;
    }

    return '';
  });

  protected readonly formIdValue = computed((): string => {
    const raw = this.node().props?.['formId'];

    if (typeof raw !== 'string') {
      return '';
    }

    return raw;
  });

  protected readonly smzFormConfig = computed(() => {
    const formId = this.formIdValue();

    if (formId === '') {
      return undefined;
    }

    return this.context().smzFormByFormId.get(formId);
  });

  protected readonly buttonLabel = computed((): string => {
    const label = this.node().props?.['label'];

    if (typeof label !== 'string') {
      return '';
    }

    return label;
  });

  protected readonly buttonClassList = computed((): string => {
    const variant = this.node().props?.['variant'];
    const primary = 'smz-json-button smz-json-button--primary w-full';
    const secondary = 'smz-json-button smz-json-button--secondary w-full';

    if (variant === 'secondary') {
      return secondary;
    }

    return primary;
  });

  protected readonly linkLabel = computed((): string => {
    const label = this.node().props?.['label'];

    if (typeof label !== 'string') {
      return '';
    }

    return label;
  });

  protected isDeclarativeFieldNodeKind(): boolean {
    return isDeclarativeFieldProtocolNodeType(this.node().type);
  }

  protected isUnimplementedRendererKind(): boolean {
    const kind = this.node().type;

    if (isDeclarativeFieldProtocolNodeType(kind)) {
      return false;
    }

    return getRendererCatalogCategoryForKind(kind) === undefined;
  }

  protected onButtonClick(): void {
    this.context().onButtonNodeActivate(this.node());
  }

  protected onLinkClick(): void {
    this.context().onLinkNodeActivate(this.node());
  }

  protected readonly dialogHeader = computed((): string | undefined => {
    const title = this.node().props?.['title'];

    if (typeof title !== 'string' || title === '') {
      return undefined;
    }

    return title;
  });

  protected readonly dialogModal = computed((): boolean => {
    const modal = this.node().props?.['modal'];

    if (modal === false) {
      return false;
    }

    return true;
  });

  protected readonly dialogDismissableMask = computed((): boolean => {
    const dismissableMask = this.node().props?.['dismissableMask'];

    if (dismissableMask === false) {
      return false;
    }

    return true;
  });

  protected readonly dialogStyle = computed((): Record<string, string> => {
    const props = this.node().props ?? {};
    const explicitWidth = props['width'];

    if (typeof explicitWidth === 'string' && explicitWidth !== '') {
      return { width: explicitWidth };
    }

    const presetId = props['presetId'];

    if (typeof presetId === 'string' && presetId !== '') {
      const width = resolveSmzJsonDialogWidthRem(presetId);

      if (width !== undefined) {
        return { width };
      }
    }

    return { width: 'min(36rem, 92vw)' };
  });

  protected onDialogVisibleChange(visible: boolean): void {
    this.dialogVisible.set(visible);
  }
}
