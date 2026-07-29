import { jsPDFOptions, HTMLOptions } from 'jspdf';

export interface SmzHtml2PdfOptions {
  margin?: number | number[] | [number, number] | [number, number, number, number];
  filename?: string;
  image?: {
    type?: 'jpeg' | 'png' | 'webp';
    quality?: number;
  };
  enableLinks?: boolean;
  html2canvas?: {
    scale?: number;
    useCORS?: boolean;
    allowTaint?: boolean;
    dpi?: number;
    letterRendering?: boolean;
    svgRendering?: boolean;
    [key: string]: unknown;
  };
  jsPDF?: {
    unit?: string;
    format?: string | [number, number];
    orientation?: 'portrait' | 'landscape';
  };
  pagebreak?: {
    mode?: string[];
    avoid?: string[];
    before?: string[];
  };
}

export interface SmzDocumentExport {
  filename: string;
  jsPDFOptions: jsPDFOptions;
  htmlOptions: HTMLOptions;
  html2pdfOptions: SmzHtml2PdfOptions;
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
