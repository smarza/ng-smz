/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { SmzMenuItem } from '../../../modules/smz-menu/models/smz-menu-item';

export type SmzEasyTableContentTypes =
  SmzEasyTableTextContent |
  SmzEasyTableCalendarContent |
  SmzEasyTableCustomContent |
  SmzEasyTableDataTransformContent |
  SmzEasyTableActionContent;

export enum SmzEasyTableContentType {
  CUSTOM = 0,
  TEXT = 12,
  CALENDAR = 16,
  // ICON = 18,
  // CURRENCY = 4,
  DATA_TRANSFORM = 5,
  ACTION = 6
}

export interface SmzEasyTableBaseContent {
  type: SmzEasyTableContentType;
  dataPath: string;
}

export interface SmzEasyTableTextContent extends SmzEasyTableBaseContent {
  type: SmzEasyTableContentType.TEXT;
}

export interface SmzEasyTableActionContent extends SmzEasyTableBaseContent {
  type: SmzEasyTableContentType.ACTION;
  items: SmzMenuItem[];
  callback?: (row: any) => SmzMenuItem[];
}

export interface SmzEasyTableCustomContent extends SmzEasyTableBaseContent {
  type: SmzEasyTableContentType.CUSTOM;
  searchPath: string;
}

export interface SmzEasyTableCalendarContent extends SmzEasyTableBaseContent {
  type: SmzEasyTableContentType.CALENDAR;
  format: 'shortDate' | 'short' | 'medium' | 'long' | 'mediumDate' | 'longDate' | 'shortTime';
}

export interface SmzEasyTableDataTransformContent extends SmzEasyTableBaseContent {
  type: SmzEasyTableContentType.DATA_TRANSFORM;
  callback: (data: any, row: any, index: number) => string;
  styleClass: string;
}