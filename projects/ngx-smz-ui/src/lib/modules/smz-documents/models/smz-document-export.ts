/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { jsPDFOptions, HTMLOptions } from 'jspdf';

export interface SmzDocumentExport {
  filename: string;
  jsPDFOptions: jsPDFOptions;
  htmlOptions: HTMLOptions;
  html2pdfOptions: any;
  margin: {
    top: number;
    left: number;
    right: number;
    bottom: number;
  },
  // This Compensation is to correct the issue where the right border is cutted on the pdf
  paddingCompensation: string;
  pageOverlapCompensation: number;
}