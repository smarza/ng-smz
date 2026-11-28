/* eslint-disable max-len -- Tailwind classes in the template */
import { ChangeDetectionStrategy, Component, booleanAttribute, input, output } from '@angular/core';
import { SmzInputTextDirective } from '@ngx-smz/ui-kit';

/**
 * Labelled slider of a token control. `moved` fires while the thumb is dragged (live preview) and `released` when
 * it is dropped or the value is confirmed by keyboard (history entry).
 */
@Component({
  selector: 'smz-theme-editor-range-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex min-w-28 flex-1', 'data-smz-part': 'range-field' },
  template: `
    <label class="flex min-w-0 flex-1 flex-col gap-1 font-ui text-ui-xs text-ui-fg-muted">
      <span class="flex justify-between gap-1.5">
        <span>{{ label() }}</span>
        <output class="font-ui-mono text-ui-fg">{{ text() }}</output>
      </span>
      <input #range type="range" class="w-full cursor-pointer accent-ui-primary" [min]="min()" [max]="max()" [step]="step()" [value]="value()" (input)="moved.emit(range.valueAsNumber)" (change)="released.emit(range.valueAsNumber)" />
    </label>
  `,
})
export class SmzThemeEditorRangeFieldComponent {
  public readonly label = input.required<string>();
  /** Current value as text, shown next to the label. */
  public readonly text = input('');
  public readonly min = input(0);
  public readonly max = input(100);
  public readonly step = input(1);
  public readonly value = input(0);

  public readonly moved = output<number>();
  public readonly released = output<number>();
}

/** Labelled text field of a token control. `entered` fires when the text is confirmed (Enter or leaving the field). */
@Component({
  selector: 'smz-theme-editor-text-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzInputTextDirective],
  host: { class: 'flex min-w-28 flex-1', 'data-smz-part': 'text-field' },
  template: `
    <label class="flex min-w-0 flex-1 flex-col gap-1 font-ui text-ui-xs text-ui-fg-muted">
      <span>{{ label() }}</span>
      <input #field smzInputText type="text" size="sm" class="font-ui-mono" autocomplete="off" spellcheck="false" [value]="value()" [invalid]="invalid()" [attr.list]="list()" [attr.placeholder]="placeholder()" (change)="entered.emit(field.value)" />
    </label>
  `,
})
export class SmzThemeEditorTextFieldComponent {
  public readonly label = input.required<string>();
  public readonly value = input('');
  public readonly placeholder = input<string | null>(null);
  public readonly invalid = input(false, { transform: booleanAttribute });
  /** Id of a `<datalist>` with suggestions. */
  public readonly list = input<string | null>(null);

  public readonly entered = output<string>();
}
