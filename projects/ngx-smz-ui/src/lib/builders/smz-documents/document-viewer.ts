import { SmzDocumentBuilder } from './document-builder';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzDocumentViewer } from '../../modules/smz-documents/models/smz-document-viewer';

export class SmzDocumentViewerBuilder extends SmzBuilderUtilities<SmzDocumentViewerBuilder> {
  protected override that = this;
  constructor(private documentBuilderRef: SmzDocumentBuilder, private viewerData: SmzDocumentViewer) {
    super();
  }

  public overrideContainerStyles(styleClass: string): SmzDocumentViewerBuilder {
    this.viewerData.container.styleClass = styleClass;
    return this;
  }

  public overridePaperStyles(styleClass: string): SmzDocumentViewerBuilder {
    this.viewerData.paper.styleClass = styleClass;
    return this;
  }

  public setZoom(initial: number, min?: number, max?: number, variation?: number): SmzDocumentViewerBuilder {
    if (!this.viewerData.zoom.isEnabled) {
      throw new Error('You cannot setZoom() while calling disableZoomControls()');
    }

    this.viewerData.zoom.min = min ?? initial;
    this.viewerData.zoom.max = max ?? initial;
    this.viewerData.zoom.initial = initial;
    this.viewerData.zoom.variation = variation ?? initial;
    return this;
  }

  public disableZoomControls(): SmzDocumentViewerBuilder {
    this.viewerData.zoom.isEnabled = false;
    return this;
  }

  public allowOpen(label: string = 'Abrir'): SmzDocumentViewerBuilder {
    this.viewerData.open.isEnabled = true;
    this.viewerData.open.label = label;
    return this;
  }

  public allowPrint(label: string = 'Imprimir'): SmzDocumentViewerBuilder {
    this.viewerData.print.isEnabled = true;
    this.viewerData.print.label = label;
    return this;
  }

  public allowDownload(label: string = 'Exportar'): SmzDocumentViewerBuilder {
    this.viewerData.download.isEnabled = true;
    this.viewerData.download.label = label;
    return this;
  }

  public get document(): SmzDocumentBuilder {
    return this.documentBuilderRef;
  }
}