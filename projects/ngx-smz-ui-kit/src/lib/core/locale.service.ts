/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable, signal } from '@angular/core';
import { Subject } from 'rxjs';

/** Textos e calendario localizados usados pelos componentes do kit. Mesmas chaves do `Translation` do PrimeNG. */
export interface SmzTranslation {
  startsWith?: string;
  contains?: string;
  notContains?: string;
  endsWith?: string;
  equals?: string;
  notEquals?: string;
  noFilter?: string;
  lt?: string;
  lte?: string;
  gt?: string;
  gte?: string;
  is?: string;
  isNot?: string;
  before?: string;
  after?: string;
  dateIs?: string;
  dateIsNot?: string;
  dateBefore?: string;
  dateAfter?: string;
  clear?: string;
  apply?: string;
  matchAll?: string;
  matchAny?: string;
  addRule?: string;
  removeRule?: string;
  accept?: string;
  reject?: string;
  choose?: string;
  upload?: string;
  cancel?: string;
  close?: string;
  pending?: string;
  dayNames?: string[];
  dayNamesShort?: string[];
  dayNamesMin?: string[];
  monthNames?: string[];
  monthNamesShort?: string[];
  chooseYear?: string;
  chooseMonth?: string;
  chooseDate?: string;
  prevDecade?: string;
  nextDecade?: string;
  prevYear?: string;
  nextYear?: string;
  prevMonth?: string;
  nextMonth?: string;
  am?: string;
  pm?: string;
  today?: string;
  weekHeader?: string;
  firstDayOfWeek?: number;
  showMonthAfterYear?: boolean;
  dateFormat?: string;
  weak?: string;
  medium?: string;
  strong?: string;
  passwordPrompt?: string;
  emptyMessage?: string;
  emptyFilterMessage?: string;
  [key: string]: any;
}

const DEFAULTS: SmzTranslation = {
  startsWith: 'Starts with',
  contains: 'Contains',
  notContains: 'Not contains',
  endsWith: 'Ends with',
  equals: 'Equals',
  notEquals: 'Not equals',
  noFilter: 'No Filter',
  lt: 'Less than',
  lte: 'Less than or equal to',
  gt: 'Greater than',
  gte: 'Greater than or equal to',
  is: 'Is',
  isNot: 'Is not',
  before: 'Before',
  after: 'After',
  dateIs: 'Date is',
  dateIsNot: 'Date is not',
  dateBefore: 'Date is before',
  dateAfter: 'Date is after',
  clear: 'Clear',
  apply: 'Apply',
  matchAll: 'Match All',
  matchAny: 'Match Any',
  addRule: 'Add Rule',
  removeRule: 'Remove Rule',
  accept: 'Yes',
  reject: 'No',
  choose: 'Choose',
  upload: 'Upload',
  cancel: 'Cancel',
  close: 'Close',
  pending: 'Pending',
  dayNames: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  dayNamesShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  dayNamesMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
  monthNames: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  monthNamesShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  chooseYear: 'Choose Year',
  chooseMonth: 'Choose Month',
  chooseDate: 'Choose Date',
  prevDecade: 'Previous Decade',
  nextDecade: 'Next Decade',
  prevYear: 'Previous Year',
  nextYear: 'Next Year',
  prevMonth: 'Previous Month',
  nextMonth: 'Next Month',
  am: 'am',
  pm: 'pm',
  today: 'Today',
  weekHeader: 'Wk',
  firstDayOfWeek: 0,
  dateFormat: 'mm/dd/yy',
  weak: 'Weak',
  medium: 'Medium',
  strong: 'Strong',
  passwordPrompt: 'Enter a password',
  emptyMessage: 'No results found',
  emptyFilterMessage: 'No results found',
};

/** Chaves de traducao usadas pelos componentes (mesmos valores do `TranslationKeys` do PrimeNG). */
export const SmzTranslationKeys = {
  STARTS_WITH: 'startsWith',
  CONTAINS: 'contains',
  NOT_CONTAINS: 'notContains',
  ENDS_WITH: 'endsWith',
  EQUALS: 'equals',
  NOT_EQUALS: 'notEquals',
  NO_FILTER: 'noFilter',
  LT: 'lt',
  LTE: 'lte',
  GT: 'gt',
  GTE: 'gte',
  IS: 'is',
  IS_NOT: 'isNot',
  BEFORE: 'before',
  AFTER: 'after',
  CLEAR: 'clear',
  APPLY: 'apply',
  MATCH_ALL: 'matchAll',
  MATCH_ANY: 'matchAny',
  ADD_RULE: 'addRule',
  REMOVE_RULE: 'removeRule',
  ACCEPT: 'accept',
  REJECT: 'reject',
  CHOOSE: 'choose',
  UPLOAD: 'upload',
  CANCEL: 'cancel',
  PENDING: 'pending',
  EMPTY_MESSAGE: 'emptyMessage',
  EMPTY_FILTER_MESSAGE: 'emptyFilterMessage',
} as const;

/**
 * Textos e nomes de calendario dos componentes do kit. O app (ou a core) chama `setTranslation` com o locale ativo.
 * Substitui `PrimeNG.setTranslation` / `getTranslation`.
 */
@Injectable({ providedIn: 'root' })
export class SmzLocaleService {
  private readonly state = signal<SmzTranslation>({ ...DEFAULTS });

  /** Traducao atual (signal: componentes reagem a mudancas de idioma). */
  public readonly translation = this.state.asReadonly();

  /** Emite quando a traducao muda (para componentes que guardam rotulos em cache). */
  public readonly translationObserver = new Subject<SmzTranslation>();

  /** Modos de filtro oferecidos por tipo de coluna (`text`, `numeric`, `date`). */
  public filterMatchModeOptions: Record<string, string[]> = {
    text: ['startsWith', 'contains', 'notContains', 'endsWith', 'equals', 'notEquals'],
    numeric: ['equals', 'notEquals', 'lt', 'lte', 'gt', 'gte'],
    date: ['dateIs', 'dateIsNot', 'dateBefore', 'dateAfter'],
  };

  public setTranslation(translation: SmzTranslation | null | undefined): void {
    this.state.set({ ...DEFAULTS, ...(translation ?? {}) });
    this.translationObserver.next(this.state());
  }

  public getTranslation<T = string>(key: string): T {
    return this.state()[key] as T;
  }
}
