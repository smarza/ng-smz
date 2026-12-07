/* eslint-disable max-len -- classes Tailwind nos templates */
import { Overlay } from '@angular/cdk/overlay';
import { NgClass } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  TemplateRef,
  ViewContainerRef,
  booleanAttribute,
  computed,
  forwardRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { SmzAnchoredPanel } from '../core/anchored-panel';
import { SmzLocaleService } from '../core/locale.service';
import { SmzValueAccessor } from '../core/value-accessor';
import { smzCalendarStart, smzFormatDate, smzParseDate, smzSameDay, smzStartOfDay, smzTwoDigits } from './date-utils';

export type SmzDatePickerValue = Date | Date[] | null;
export type SmzDateSelectionMode = 'single' | 'multiple' | 'range';
type View = 'date' | 'month' | 'year';

interface DayCell {
  date: Date;
  label: number;
  inMonth: boolean;
  today: boolean;
  disabled: boolean;
}

/**
 * Seletor de data (e hora). Substitui o `p-datepicker` do PrimeNG.
 *
 * <ui-date-picker [formControl]="data" dateFormat="dd/mm/yy" [showTime]="true" />
 *
 * Formato de texto no estilo jQuery UI (`dd/mm/yy`, `MM d, yy`...). Os nomes de mes e dia vem do `SmzLocaleService`.
 */
@Component({
  selector: 'ui-date-picker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass],
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SmzDatePickerComponent), multi: true }],
  host: { class: 'group/smz-field block min-w-0' },
  template: `
    <div #anchor class="relative flex w-full items-stretch" [ngClass]="styleClass()">
      <input
        #field
        type="text"
        autocomplete="off"
        data-smz-part="field"
        class="h-ui-date-picker-field w-full min-w-0 rounded-ui-date-picker-field border border-ui-date-picker-field bg-ui-date-picker-field px-ui-date-picker-field-x font-ui text-ui-date-picker-field-size text-ui-date-picker-field transition-colors duration-ui-date-picker-field placeholder:text-ui-date-picker-placeholder focus:outline-none focus:border-ui-date-picker-field-focus focus:ring-1 focus:ring-ui-date-picker-field-focus disabled:cursor-not-allowed disabled:opacity-ui-date-picker-field-disabled disabled:border-ui-date-picker-field-disabled disabled:bg-ui-date-picker-field-disabled disabled:text-ui-date-picker-field-disabled group-[.ng-invalid.ng-dirty]/smz-field:border-ui-date-picker-field-invalid"
        [class.pr-10]="showIcon()"
        [attr.id]="inputId() || null"
        [attr.placeholder]="placeholder() || null"
        [attr.aria-haspopup]="'dialog'"
        [attr.aria-expanded]="open()"
        [readOnly]="readonlyInput()"
        [disabled]="isDisabled()"
        [value]="text()"
        (focus)="onFocus()"
        (click)="onFieldClick()"
        (input)="onTyping($event)"
        (keydown)="onKeydown($event)"
        (blur)="onBlur($event)"
      />
      @if (showIcon()) {
        <button
          type="button"
          aria-label="Abrir calendario"
          data-smz-part="icon"
          class="absolute inset-y-0 right-0 inline-flex w-10 cursor-pointer items-center justify-center rounded-r-ui-date-picker-icon text-ui-date-picker-icon hover:text-ui-date-picker-icon-hover disabled:cursor-not-allowed disabled:opacity-ui-date-picker-icon-disabled"
          [disabled]="isDisabled()"
          (click)="toggle()"
        >
          <svg viewBox="0 0 16 16" class="h-4 w-4" fill="none" aria-hidden="true">
            <rect x="2" y="3" width="12" height="11" rx="2" stroke="currentColor" stroke-width="1.5" />
            <path d="M2 6.5h12M5.5 1.5v3M10.5 1.5v3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
        </button>
      }
    </div>

    <ng-template #panel>
      <div
        data-smz-part="panel"
        class="w-ui-date-picker-panel rounded-ui-date-picker-panel border border-ui-date-picker-panel bg-ui-date-picker-panel p-ui-date-picker-panel font-ui text-ui-date-picker-panel-size text-ui-date-picker-panel shadow-ui-date-picker-panel"
        role="dialog"
        aria-label="Calendario"
        (mousedown)="$event.preventDefault()"
      >
        @if (!timeOnly()) {
          <div data-smz-part="header" class="mb-2 flex items-center justify-between gap-ui-date-picker-header">
            <button
              type="button"
              data-smz-part="nav"
              class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-ui-date-picker-nav hover:bg-ui-date-picker-button-hover"
              [attr.aria-label]="translation().prevMonth"
              (click)="shift(-1)"
            >
              <svg viewBox="0 0 16 16" class="h-4 w-4" fill="none" aria-hidden="true"><path d="M10 4l-4 4 4 4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </button>
            <div data-smz-part="title" class="flex items-center gap-ui-date-picker-header font-ui-date-picker-header">
              @if (view() === 'date') {
                <button
                  type="button"
                  data-smz-part="title-month"
                  class="cursor-pointer rounded-ui-date-picker-title px-ui-date-picker-title-x py-ui-date-picker-title-y hover:bg-ui-date-picker-button-hover"
                  (click)="view.set('month')"
                >{{ monthName() }}</button>
              }
              @if (view() !== 'year') {
                <button
                  type="button"
                  data-smz-part="title-year"
                  class="cursor-pointer rounded-ui-date-picker-title px-ui-date-picker-title-x py-ui-date-picker-title-y hover:bg-ui-date-picker-button-hover"
                  (click)="view.set('year')"
                >{{ viewYear() }}</button>
              }
              @else {
                <span class="px-ui-date-picker-title-x py-ui-date-picker-title-y">{{ decadeStart() }} - {{ decadeStart() + 9 }}</span>
              }
            </div>
            <button
              type="button"
              data-smz-part="nav"
              class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-ui-date-picker-nav hover:bg-ui-date-picker-button-hover"
              [attr.aria-label]="translation().nextMonth"
              (click)="shift(1)"
            >
              <svg viewBox="0 0 16 16" class="h-4 w-4" fill="none" aria-hidden="true"><path d="M6 4l4 4-4 4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </button>
          </div>

          @if (view() === 'date') {
            <div data-smz-part="days" class="grid grid-cols-7 gap-y-ui-date-picker-grid text-center" role="grid">
              @for (name of weekdayNames(); track $index) {
                <span data-smz-part="weekday" class="py-ui-date-picker-weekday-y text-ui-date-picker-weekday-size font-ui-date-picker-weekday text-ui-date-picker-weekday">{{ name }}</span>
              }
              @for (cell of cells(); track cell.date.getTime()) {
                <button
                  type="button"
                  data-smz-part="day"
                  class="mx-auto inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-ui-date-picker-day text-ui-date-picker-day-size transition-colors duration-ui-date-picker-day disabled:cursor-not-allowed disabled:opacity-ui-date-picker-day-disabled"
                  [class]="dayClasses(cell)"
                  [disabled]="cell.disabled"
                  [attr.aria-selected]="isSelected(cell.date)"
                  (click)="pickDay(cell)"
                >
                  {{ cell.label }}
                </button>
              }
            </div>
          }
          @else if (view() === 'month') {
            <div data-smz-part="months" class="grid grid-cols-3 gap-ui-date-picker-grid">
              @for (name of monthNamesShort(); track $index; let month = $index) {
                <button
                  type="button"
                  data-smz-part="cell"
                  class="cursor-pointer rounded-ui-date-picker-cell px-ui-date-picker-cell-x py-ui-date-picker-cell-y text-ui-date-picker-cell-size hover:bg-ui-date-picker-cell-hover"
                  [class]="month === viewMonth() ? 'bg-ui-date-picker-cell-selected text-ui-date-picker-cell-selected' : ''"
                  (click)="pickMonth(month)"
                >{{ name }}</button>
              }
            </div>
          }
          @else {
            <div data-smz-part="years" class="grid grid-cols-2 gap-ui-date-picker-grid">
              @for (year of decadeYears(); track year) {
                <button
                  type="button"
                  data-smz-part="cell"
                  class="cursor-pointer rounded-ui-date-picker-cell px-ui-date-picker-cell-x py-ui-date-picker-cell-y text-ui-date-picker-cell-size hover:bg-ui-date-picker-cell-hover"
                  [class]="year === viewYear() ? 'bg-ui-date-picker-cell-selected text-ui-date-picker-cell-selected' : ''"
                  (click)="pickYear(year)"
                >{{ year }}</button>
              }
            </div>
          }
        }

        @if (showTime() || timeOnly()) {
          <div data-smz-part="time" class="flex items-center justify-center gap-ui-date-picker-time" [class]="timeOnly() ? '' : 'mt-3 border-t border-ui-date-picker-time pt-3'">
            <div class="flex flex-col items-center">
              <button type="button" class="h-6 w-8 cursor-pointer rounded-ui-date-picker-time-step hover:bg-ui-date-picker-button-hover" aria-label="Aumentar hora" (click)="stepTime('h', 1)">+</button>
              <span class="w-8 text-center text-ui-date-picker-time-size tabular-nums">{{ displayHour() }}</span>
              <button type="button" class="h-6 w-8 cursor-pointer rounded-ui-date-picker-time-step hover:bg-ui-date-picker-button-hover" aria-label="Diminuir hora" (click)="stepTime('h', -1)">-</button>
            </div>
            <span class="pb-0.5 text-ui-date-picker-time-size">:</span>
            <div class="flex flex-col items-center">
              <button type="button" class="h-6 w-8 cursor-pointer rounded-ui-date-picker-time-step hover:bg-ui-date-picker-button-hover" aria-label="Aumentar minuto" (click)="stepTime('m', 1)">+</button>
              <span class="w-8 text-center text-ui-date-picker-time-size tabular-nums">{{ twoDigits(minute()) }}</span>
              <button type="button" class="h-6 w-8 cursor-pointer rounded-ui-date-picker-time-step hover:bg-ui-date-picker-button-hover" aria-label="Diminuir minuto" (click)="stepTime('m', -1)">-</button>
            </div>
            @if (showSeconds()) {
              <span class="pb-0.5 text-ui-date-picker-time-size">:</span>
              <div class="flex flex-col items-center">
                <button type="button" class="h-6 w-8 cursor-pointer rounded-ui-date-picker-time-step hover:bg-ui-date-picker-button-hover" aria-label="Aumentar segundo" (click)="stepTime('s', 1)">+</button>
                <span class="w-8 text-center text-ui-date-picker-time-size tabular-nums">{{ twoDigits(second()) }}</span>
                <button type="button" class="h-6 w-8 cursor-pointer rounded-ui-date-picker-time-step hover:bg-ui-date-picker-button-hover" aria-label="Diminuir segundo" (click)="stepTime('s', -1)">-</button>
              </div>
            }
            @if (hourFormat() === '12') {
              <button
                type="button"
                data-smz-part="ampm"
                class="ml-2 h-8 w-10 cursor-pointer rounded-ui-date-picker-ampm border border-ui-date-picker-ampm text-ui-date-picker-ampm-size hover:bg-ui-date-picker-button-hover"
                (click)="stepTime('h', 12)"
              >{{ hour() >= 12 ? translation().pm : translation().am }}</button>
            }
          </div>
        }

        @if (showButtonBar()) {
          <div data-smz-part="buttonbar" class="smz-datepicker-buttonbar mt-3 flex items-center justify-between border-t border-ui-date-picker-buttonbar pt-2">
            <button
              type="button"
              class="cursor-pointer rounded-ui-date-picker-buttonbar-button px-ui-date-picker-buttonbar-button-x py-ui-date-picker-buttonbar-button-y text-ui-date-picker-buttonbar-button-size text-ui-date-picker-buttonbar-button hover:bg-ui-date-picker-buttonbar-button-hover"
              (click)="goToday()"
            >{{ translation().today }}</button>
            <button
              type="button"
              class="cursor-pointer rounded-ui-date-picker-buttonbar-button px-ui-date-picker-buttonbar-button-x py-ui-date-picker-buttonbar-button-y text-ui-date-picker-buttonbar-button-size text-ui-date-picker-buttonbar-button hover:bg-ui-date-picker-buttonbar-button-hover"
              (click)="clearValue()"
            >{{ translation().clear }}</button>
          </div>
        }
      </div>
    </ng-template>
  `,
})
export class SmzDatePickerComponent extends SmzValueAccessor<SmzDatePickerValue> implements OnDestroy {
  public readonly selectionMode = input<SmzDateSelectionMode>('single');
  public readonly dateFormat = input<string | null | undefined>(undefined);
  public readonly showTime = input(false, { transform: booleanAttribute });
  public readonly timeOnly = input(false, { transform: booleanAttribute });
  public readonly showSeconds = input(false, { transform: booleanAttribute });
  public readonly hourFormat = input<'12' | '24'>('24');
  public readonly minDate = input<Date | null | undefined>(null);
  public readonly maxDate = input<Date | null | undefined>(null);
  public readonly showButtonBar = input(false, { transform: booleanAttribute });
  public readonly showIcon = input(false, { transform: booleanAttribute });
  public readonly showOnFocus = input(true, { transform: booleanAttribute });
  public readonly keepInvalid = input(false, { transform: booleanAttribute });
  public readonly readonlyInput = input(false, { transform: booleanAttribute });
  public readonly placeholder = input<string | null | undefined>('');
  public readonly inputId = input<string | null | undefined>('');
  public readonly styleClass = input<string | null | undefined>('');
  /** Aceitos por compatibilidade com o `p-datepicker`; sem efeito. */
  public readonly appendTo = input<unknown>(undefined);
  public readonly touchUI = input(false, { transform: booleanAttribute });
  public readonly focusTrap = input(true, { transform: booleanAttribute });

  public readonly selected = output<Date>();
  public readonly cleared = output<void>();
  public readonly opened = output<void>();
  public readonly closed = output<void>();
  public readonly blurred = output<Event>();

  private readonly locale = inject(SmzLocaleService);
  protected readonly translation = this.locale.translation;
  protected readonly open = signal(false);
  protected readonly view = signal<View>('date');
  private readonly viewDate = signal<Date>(new Date());
  private readonly typed = signal<string | null>(null);
  protected readonly hour = signal(0);
  protected readonly minute = signal(0);
  protected readonly second = signal(0);

  protected readonly viewYear = computed(() => this.viewDate().getFullYear());
  protected readonly viewMonth = computed(() => this.viewDate().getMonth());
  protected readonly decadeStart = computed(() => Math.floor(this.viewYear() / 10) * 10);
  protected readonly decadeYears = computed(() => Array.from({ length: 10 }, (_, index) => this.decadeStart() + index));
  protected readonly monthName = computed(() => this.translation().monthNames?.[this.viewMonth()] ?? '');
  protected readonly monthNamesShort = computed(() => this.translation().monthNamesShort ?? []);
  protected readonly effectiveFormat = computed(() => this.dateFormat() ?? this.translation().dateFormat ?? 'dd/mm/yy');

  protected readonly weekdayNames = computed(() => {
    const names = this.translation().dayNamesMin ?? [];
    const first = this.translation().firstDayOfWeek ?? 0;
    return names.map((_, index) => names[(index + first) % names.length]);
  });

  protected readonly cells = computed<DayCell[]>(() => {
    const first = this.translation().firstDayOfWeek ?? 0;
    const start = smzCalendarStart(this.viewYear(), this.viewMonth(), first);
    const today = new Date();
    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index);
      return { date, label: date.getDate(), inMonth: date.getMonth() === this.viewMonth(), today: smzSameDay(date, today), disabled: this.isOutOfRange(date) };
    });
  });

  protected readonly displayHour = computed(() => {
    if (this.hourFormat() === '24') return smzTwoDigits(this.hour());
    const value = this.hour() % 12;
    return smzTwoDigits(value === 0 ? 12 : value);
  });

  protected readonly text = computed(() => {
    const typed = this.typed();
    return typed !== null ? typed : this.formatValue(this.current());
  });

  private readonly overlay = inject(Overlay);
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly anchorRef = viewChild.required<ElementRef<HTMLElement>>('anchor');
  private readonly fieldRef = viewChild.required<ElementRef<HTMLInputElement>>('field');
  private readonly panel = viewChild.required<TemplateRef<unknown>>('panel');
  private readonly anchored = new SmzAnchoredPanel(this.overlay, this.viewContainer);

  /**
   * Aceita `Date`, string (ISO ou parseavel) e numero (timestamp), como o `p-datepicker`.
   * Valores invalidos viram `null` em vez de lancar. O modelo do formulario so muda quando o usuario escolhe uma data.
   */
  public override writeValue(value: SmzDatePickerValue | string | number): void {
    const coerced = coerceDateValue(value);
    super.writeValue(coerced);
    this.typed.set(null);
    this.syncViewTo(coerced);
  }

  public ngOnDestroy(): void {
    this.anchored.close();
  }

  protected twoDigits(value: number): string {
    return smzTwoDigits(value);
  }

  protected toggle(): void {
    if (this.open()) this.close();
    else this.openPanel();
  }

  protected onFocus(): void {
    if (this.showOnFocus()) this.openPanel();
  }

  protected onFieldClick(): void {
    this.openPanel();
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.commitTyped();
      this.close();
    }
    else if (event.key === 'Escape' || event.key === 'Tab') {
      this.close();
    }
    else if (event.key === 'ArrowDown' && !this.open()) {
      event.preventDefault();
      this.openPanel();
    }
  }

  protected onTyping(event: Event): void {
    this.typed.set((event.target as HTMLInputElement).value);
  }

  protected onBlur(event: Event): void {
    if (this.open()) return;
    this.commitTyped();
    this.touch();
    this.blurred.emit(event);
  }

  protected shift(direction: -1 | 1): void {
    const date = this.viewDate();
    if (this.view() === 'date') this.viewDate.set(new Date(date.getFullYear(), date.getMonth() + direction, 1));
    else if (this.view() === 'month') this.viewDate.set(new Date(date.getFullYear() + direction, date.getMonth(), 1));
    else this.viewDate.set(new Date(date.getFullYear() + direction * 10, date.getMonth(), 1));
    this.anchored.updatePosition();
  }

  protected pickMonth(month: number): void {
    this.viewDate.set(new Date(this.viewYear(), month, 1));
    this.view.set('date');
  }

  protected pickYear(year: number): void {
    this.viewDate.set(new Date(year, this.viewMonth(), 1));
    this.view.set('month');
  }

  protected isSelected(date: Date): boolean {
    const value = this.current();
    if (Array.isArray(value)) return value.some((entry) => smzSameDay(entry, date));
    return smzSameDay(value, date);
  }

  protected isInRange(date: Date): boolean {
    const value = this.current();
    if (this.selectionMode() !== 'range' || !Array.isArray(value) || !value[0] || !value[1]) return false;
    const day = smzStartOfDay(date).getTime();
    return day > smzStartOfDay(value[0]).getTime() && day < smzStartOfDay(value[1]).getTime();
  }

  protected dayClasses(cell: DayCell): string {
    if (this.isSelected(cell.date)) return 'bg-ui-date-picker-day-selected text-ui-date-picker-day-selected';
    if (this.isInRange(cell.date)) return 'bg-ui-date-picker-day-range text-ui-date-picker-day-range';
    if (cell.today) return 'border border-ui-date-picker-day-today text-ui-date-picker-day-today hover:bg-ui-date-picker-day-hover';
    return cell.inMonth ? 'hover:bg-ui-date-picker-day-hover' : 'text-ui-date-picker-day-outside hover:bg-ui-date-picker-day-hover';
  }

  protected pickDay(cell: DayCell): void {
    const date = this.withTime(cell.date);
    const mode = this.selectionMode();
    const current = this.current();

    if (mode === 'multiple') {
      const list = Array.isArray(current) ? current : [];
      const exists = list.some((entry) => smzSameDay(entry, date));
      this.commit(exists ? list.filter((entry) => !smzSameDay(entry, date)) : [...list, date]);
    }
    else if (mode === 'range') {
      const range = Array.isArray(current) ? current : [];
      if (range.length === 1 || (range.length === 2 && range[1] !== null)) {
        if (range.length === 1 && range[0]) {
          const [start, end] = range[0].getTime() <= date.getTime() ? [range[0], date] : [date, range[0]];
          this.commit([start, end]);
        }
        else {
          this.commit([date]);
        }
      }
      else {
        this.commit([date]);
      }
    }
    else {
      this.commit(date);
    }

    this.typed.set(null);
    this.selected.emit(date);
    if (!cell.inMonth) this.viewDate.set(new Date(date.getFullYear(), date.getMonth(), 1));

    const done = mode === 'single' ? !this.showTime() : mode === 'range' ? Array.isArray(this.current()) && (this.current() as Date[]).length === 2 : false;
    if (done) this.close();
  }

  protected goToday(): void {
    const today = new Date();
    this.pickDay({ date: smzStartOfDay(today), label: today.getDate(), inMonth: true, today: true, disabled: false });
    this.viewDate.set(new Date(today.getFullYear(), today.getMonth(), 1));
    if (this.selectionMode() === 'single') this.close();
  }

  protected clearValue(): void {
    this.commit(null);
    this.typed.set(null);
    this.cleared.emit();
    this.close();
  }

  protected stepTime(unit: 'h' | 'm' | 's', delta: number): void {
    if (unit === 'h') this.hour.set((this.hour() + delta + 24) % 24);
    if (unit === 'm') this.minute.set((this.minute() + delta + 60) % 60);
    if (unit === 's') this.second.set((this.second() + delta + 60) % 60);

    const value = this.current();
    const base = Array.isArray(value) ? value[value.length - 1] : value;
    if (base) {
      const updated = this.withTime(base);
      this.commit(Array.isArray(value) ? [...value.slice(0, -1), updated] : updated);
      this.typed.set(null);
    }
    else if (this.timeOnly()) {
      this.commit(this.withTime(new Date()));
    }
  }

  private openPanel(): void {
    if (this.isDisabled() || this.readonlyInput() || this.open()) return;
    this.view.set('date');
    this.syncViewTo(this.current());
    this.anchored.open(this.anchorRef().nativeElement, this.panel(), {
      offsetClass: 'my-ui-date-picker-panel-offset',
      onDismiss: () => this.afterClose(),
    });
    this.open.set(true);
    this.opened.emit();
  }

  private close(): void {
    if (!this.open()) return;
    this.anchored.close();
    this.afterClose();
  }

  private afterClose(): void {
    this.open.set(false);
    this.commitTyped();
    this.closed.emit();
    this.touch();
  }

  private syncViewTo(value: SmzDatePickerValue): void {
    const base = Array.isArray(value) ? value[value.length - 1] ?? null : value;
    const reference = base ?? new Date();
    this.viewDate.set(new Date(reference.getFullYear(), reference.getMonth(), 1));
    this.hour.set(reference.getHours());
    this.minute.set(reference.getMinutes());
    this.second.set(this.showSeconds() ? reference.getSeconds() : 0);
  }

  private withTime(date: Date): Date {
    if (!this.showTime() && !this.timeOnly()) return smzStartOfDay(date);
    return new Date(date.getFullYear(), date.getMonth(), date.getDate(), this.hour(), this.minute(), this.showSeconds() ? this.second() : 0);
  }

  private isOutOfRange(date: Date): boolean {
    const min = this.minDate();
    const max = this.maxDate();
    const day = smzStartOfDay(date).getTime();
    return (!!min && day < smzStartOfDay(min).getTime()) || (!!max && day > smzStartOfDay(max).getTime());
  }

  private formatSingle(date: Date): string {
    const translation = this.translation();
    const dateText = this.timeOnly() ? '' : smzFormatDate(date, this.effectiveFormat(), translation);
    if (!this.showTime() && !this.timeOnly()) return dateText;

    let hours = date.getHours();
    let suffix = '';
    if (this.hourFormat() === '12') {
      suffix = ` ${hours >= 12 ? translation.pm : translation.am}`;
      hours = hours % 12 === 0 ? 12 : hours % 12;
    }
    const time = `${smzTwoDigits(hours)}:${smzTwoDigits(date.getMinutes())}${this.showSeconds() ? ':' + smzTwoDigits(date.getSeconds()) : ''}${suffix}`;
    return dateText ? `${dateText} ${time}` : time;
  }

  private formatValue(value: SmzDatePickerValue): string {
    if (!value) return '';
    if (!Array.isArray(value)) return this.formatSingle(value);
    if (this.selectionMode() === 'range') return value.filter(Boolean).map((entry) => this.formatSingle(entry)).join(' - ');
    return value.map((entry) => this.formatSingle(entry)).join(', ');
  }

  private parseSingle(text: string): Date | null {
    let rest = text.trim();
    let hours = 0;
    let minutes = 0;
    let seconds = 0;

    if (this.showTime() || this.timeOnly()) {
      const match = /(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(am|pm)?$/i.exec(rest);
      if (match) {
        hours = Number(match[1]);
        minutes = Number(match[2]);
        seconds = match[3] ? Number(match[3]) : 0;
        if (match[4]) hours = (hours % 12) + (match[4].toLowerCase() === 'pm' ? 12 : 0);
        rest = rest.slice(0, match.index).trim();
      }
      else if (this.timeOnly()) {
        return null;
      }
    }

    const base = this.timeOnly() ? new Date() : smzParseDate(rest, this.effectiveFormat(), this.translation());
    if (!base) return null;
    const date = new Date(base.getFullYear(), base.getMonth(), base.getDate(), hours, minutes, seconds);
    return this.isOutOfRange(date) ? null : date;
  }

  /** Interpreta o texto digitado; se invalido, descarta (ou mantem, com `keepInvalid`). */
  private commitTyped(): void {
    const text = this.typed();
    if (text === null) return;

    const mode = this.selectionMode();
    if (text.trim() === '') {
      this.commit(null);
      this.typed.set(null);
      return;
    }

    let parsed: SmzDatePickerValue = null;
    if (mode === 'single') {
      parsed = this.parseSingle(text);
    }
    else {
      const separator = mode === 'range' ? ' - ' : ',';
      const parts = text.split(separator).map((entry) => this.parseSingle(entry));
      parsed = parts.every((entry) => entry !== null) ? (parts as Date[]) : null;
    }

    if (parsed !== null) {
      this.commit(parsed);
      this.typed.set(null);
    }
    else if (!this.keepInvalid()) {
      this.typed.set(null);
    }
  }
}

function toDate(value: unknown): Date | null {
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  if (typeof value === 'string' || typeof value === 'number') {
    if (value === '') return null;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  }
  return null;
}

function coerceDateValue(value: unknown): SmzDatePickerValue {
  if (Array.isArray(value)) {
    const dates = value.map(toDate).filter((date): date is Date => date !== null);
    return dates.length > 0 ? dates : null;
  }
  return toDate(value);
}
