import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, forwardRef, input } from '@angular/core';
import { NgxSmzFormsModule } from '@ngx-smz/core';

import type { SmzRenderContext } from '../render-context/smz-render-context';
import type { SmzNode } from '../types/json-render-spec.types';
import { isDeclarativeFieldNodeType } from './fields/field-node-types';
import {
  smzJsonCardHostClass,
  smzJsonCenteredContainerHostClass,
  smzJsonHeadingHostClass,
  smzJsonPageHostClass,
  smzJsonStackHostClass,
  smzJsonTextHostClass,
} from './layout/layout-host-classes';

@Component({
  selector: 'smz-json-node-host',
  standalone: true,
  imports: [
    CommonModule,
    NgxSmzFormsModule,
    forwardRef(() => SmzJsonNodeHostComponent),
  ],
  templateUrl: './smz-json-node-host.component.html',
  styleUrl: './smz-json-node-host.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SmzJsonNodeHostComponent {
  public readonly node = input.required<SmzNode>();

  public readonly context = input.required<SmzRenderContext>();

  protected readonly pageClass = smzJsonPageHostClass;

  protected readonly centeredClass = smzJsonCenteredContainerHostClass;

  protected readonly stackClass = smzJsonStackHostClass;

  protected readonly cardClass = smzJsonCardHostClass;

  protected readonly headingClass = smzJsonHeadingHostClass;

  protected readonly textBodyClass = smzJsonTextHostClass;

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

  protected isFieldNodeType(): boolean {
    return isDeclarativeFieldNodeType(this.node().type);
  }

  protected onButtonClick(): void {
    this.context().onButtonNodeActivate(this.node());
  }

  protected onLinkClick(): void {
    this.context().onLinkNodeActivate(this.node());
  }
}
