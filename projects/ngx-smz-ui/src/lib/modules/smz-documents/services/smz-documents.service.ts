/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type, no-var, no-case-declarations */
import { ElementRef, Injectable } from '@angular/core';
import { Store } from '@ngxs/store';
import { jsPDF } from 'jspdf';
import html2pdf from 'html2pdf.js';
import { cloneDeep } from 'lodash-es';
import { ApplicationActions } from '../../../state/global/application/application.actions';
import { SmzDocumentState } from '../models/smz-document';
import { ToastActions } from '../../../state/global/application/application.actions.toast';
import { SmzJsPdfUtils } from './jspdf-utils';
import { smzWithHtml2CanvasColorFix, smzWithHtml2CanvasLightClone } from './html2canvas-colors';

const INITIAL_ZOOM = 1;

@Injectable()
export class SmzDocumentsService {
  public showDownloadControl: boolean; // deixar o usuário baixar o pdf
  public showExportControl: boolean; // exportar o pdf em formato blob para o component pai
  public zoom = INITIAL_ZOOM;
  public filename = 'sample';
  public state: SmzDocumentState;
  public paperElement: ElementRef;

  constructor(private store: Store) {
    this.zoom = INITIAL_ZOOM;

    this.showDownloadControl = true;
    this.showExportControl = true;
  }

  public setZoom(zoom: number): void {
    this.zoom = zoom;
  }

  public setFilename(filename: string): void {
    this.filename = filename;
  }

  public setState(state: SmzDocumentState): void {
    this.state = state;
  }

  public setPaperElement(paperElement: ElementRef): void {
    this.paperElement = paperElement;
  }

  public generate(action: 'open' | 'print' | 'download'): void {
    this.store.dispatch(new ApplicationActions.StartGlobalLoading());

    window.scrollTo(0, 0);

    setTimeout(() => {
      this.generatePdf(action, this.paperElement, this.state)
        .then(() => {
          this.store.dispatch(new ApplicationActions.StopGlobalLoading());
        })
        .catch((error: unknown) => {
          console.error('SmzDocumentsService: PDF generation failed.', error);
          this.store.dispatch(new ApplicationActions.StopGlobalLoading());
          this.store.dispatch(new ToastActions.Error('Não foi possível gerar o PDF.'));
        });
    }, 100);
  }

  public moreZoom(): void {
    const next = this.zoom + this.state.viewer.zoom.variation;
    this.setZoom(next <= this.state.viewer.zoom.max ? next : this.state.viewer.zoom.max);
  }

  public lessZoom(): void {
    const next = this.zoom - this.state.viewer.zoom.variation;
    this.setZoom(next >= this.state.viewer.zoom.min ? next : this.state.viewer.zoom.min);
  }

  public restoreZoom(): void {
    this.setZoom(this.state.viewer.zoom.initial);
  }

  private generatePdf(action: 'open' | 'print' | 'download', element: ElementRef, state: SmzDocumentState): Promise<any> {

    if (state.isDebug) {
      return Promise.reject(new Error('You cannot download in debug mode.'));
    }

    return new Promise((resolve, reject) => {

      setTimeout(() => {

        switch (state.renderer) {
        case 'html2pdf':
          // html2canvas 1.x cannot parse color(srgb …) and other modern colour functions: convert them in the clone.
          const html2pdfOptions = state.export.html2pdfOptions ?? {};
          const html2pdfWorker = html2pdf()
              .from(element.nativeElement)
              .set({
                ...html2pdfOptions,
                html2canvas: smzWithHtml2CanvasLightClone({ ...html2pdfOptions.html2canvas, onclone: smzWithHtml2CanvasColorFix(html2pdfOptions.html2canvas?.['onclone']) }),
              } as object)
              .toPdf();

          html2pdfWorker.get('pdf').then((pdf) => {

            if (state.summary.showPageNumbers) {
              SmzJsPdfUtils.addPageNumbers(pdf, state);
            }

          }, () => undefined); // the failure is reported by the output promise below

          switch (action) {
          case 'open': {
            html2pdfWorker.outputPdf()
                  .then((pdf) => {
                    const base64Pdf = btoa(pdf);
                    window.open(base64Pdf, '_blank');
                    resolve('Resolved');
                  }, reject);

            break;
          }
          // case 'print': this.pdfMakeService.pdfMake.createPdf(document).print(); break;
          case 'download': {
            html2pdfWorker.save()
                  .then(() => { resolve('Resolved'); }, reject);

            break;
          }
          }
          break;

        case 'jspdf':

          // console.log('2 Document htmlOptions', state.export.htmlOptions);

          const doc = new jsPDF(cloneDeep(state.export.jsPDFOptions));

          doc.addFont('assets/fonts/Roboto-Thin.ttf', 'Thin', 'normal', 100);
          doc.addFont('assets/fonts/Roboto-Light.ttf', 'Light', 'normal', 300);
          doc.addFont('assets/fonts/Roboto-Regular.ttf', 'Roboto', 'normal', 400);
          doc.addFont('assets/fonts/Roboto-Medium.ttf', 'Medium', 'normal', 500);
          doc.addFont('assets/fonts/Roboto-Bold.ttf', 'Bold', 'normal', 700);

          const htmlOptions = cloneDeep(state.export.htmlOptions) ?? {};
          htmlOptions.html2canvas = smzWithHtml2CanvasLightClone({ ...htmlOptions.html2canvas, onclone: smzWithHtml2CanvasColorFix(htmlOptions.html2canvas?.onclone) }) as typeof htmlOptions.html2canvas;

          doc.html(element.nativeElement, htmlOptions).then(() => {

            switch (action) {
            case 'open': {
              doc.output('dataurlnewwindow', { filename: `${this.filename}.pdf` });
              resolve('Resolved');

              break;
            }
            // case 'print': this.pdfMakeService.pdfMake.createPdf(document).print(); break;
            case 'download': {
              const saving = doc.save(`${this.filename}.pdf`, { returnPromise: true });
              (saving as any).then(() => {
                resolve('Resolved');
              }, reject);

              break;
            }
            }
          }, reject);

          break;

        default:
          break;
        }

      }, 0);

    });
  }
}


// console.log('doc', doc);
// console.log('autoTable', autoTable);
// console.log('jsPDF', jsPDF);

// var totalPagesExp = '{total_pages_count_string}';

// (doc as any).autoTable({
//   html: '#my-table',
//   rowPageBreak: 'auto',
//   didDrawPage: function (data) {
//     // Header
//     doc.setFontSize(20)
//     doc.setTextColor(40)

//     // Footer
//     var str = 'Page ' +  (doc as any).internal.getNumberOfPages();
//     // Total page number plugin only available in jspdf v1.0+
//     if (typeof doc.putTotalPages === 'function') {
//       str = str + ' of ' + totalPagesExp
//     }
//     doc.setFontSize(10)

//     // jsPDF 1.4+ uses getWidth, <1.4 uses .width
//     var pageSize = doc.internal.pageSize
//     var pageHeight = pageSize.height ? pageSize.height : pageSize.getHeight()
//     doc.text(str, data.settings.margin.left, pageHeight - 10)
//   },
//   margin: { top: 30 },
// });

// // Total page number plugin only available in jspdf v1.0+
// if (typeof doc.putTotalPages === 'function') {
//   doc.putTotalPages(totalPagesExp)
// }

// // Open PDF document in browser's new tab
// doc.output('dataurlnewwindow');

// // Download PDF doc
// doc.save('table.pdf');