/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
export type SmzContentTypes =
  SmzTextContent |
  SmzCalendarContent |
  SmzIconContent |
  SmzCurrencyContent |
  SmzDataTransform |
  SmzCustomContent |
  SmzMaskContent;

export enum SmzExportableContentType {
  NONE = 0,
  TEXT = 1,
  NUMBER = 2,
  DATETIME = 3,
  BOOLEAN = 4,
  HYPERLINK = 5,
  AUTODETECT = 6

}

export enum SmzExportableContentSource {
  DATA = 0,
  DATA_TRANSFORM = 1,
}

export enum SmzContentType {
  CUSTOM = 0,
  TEXT = 12,
  CALENDAR = 16,
  ICON = 18,
  CURRENCY = 4,
  DATA_TRANSFORM = 5
}

export interface SmzTextContent {

}

export interface SmzCustomContent {
  getFilterableData: (data: any, row: any, index: number) => string;
}

export interface SmzDataTransform {
  callback: (data: any, row: any, index: number) => string;
  getFilterableData: (data: any, row: any, index: number) => string;
}

export interface SmzCalendarContent {
  format?: 'shortDate' | 'short' | 'medium' | 'long' | 'mediumDate' | 'longDate' | 'shortTime';
}

export interface SmzIconContent {
  matches: SmzIconContentMatch[];
  getFilterableData: (data: any, row: any, index: number) => string;
}

export interface SmzCurrencyContent {

}

export interface SmzMaskContent {
  mask: string;
}

export interface SmzIconContentMatch {
  icon: string;
  class: string;
  value: any;
  tooltip?: string;
}