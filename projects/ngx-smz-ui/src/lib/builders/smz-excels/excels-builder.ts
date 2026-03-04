import { GlobalInjector } from '../../common/services/global-injector';
import { SmzExcelFontDefinitions, SmzExcelThemeDefinitions, SmzExcelTypeDefinitions } from '../../modules/smz-excels/models/smz-excel-definitions';
import { SmzExcelState, SmzExcelTableSheet } from '../../modules/smz-excels/models/smz-excel-table';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzExcelsSheetsBuilder } from './excels-sheets';

export class SmzExcelsBuilder extends SmzBuilderUtilities<SmzExcelsBuilder> {
  protected override that = this;
  private defaultConfig = GlobalInjector.config;
  public excelState: SmzExcelState = {
    isDebug: false,
    isRequestLimitExceeded: false,
    workbookModel: {
      fileName: 'excel',
      title: '',
      author: '',
      company: '',
      comments: '',
      globalColumnBehavior: {
        date: { format: 'dd/MM/yyyy' },
        hyperlink: { isHtml: false },
        newLineSeparator: null
      },
      watermark: undefined,
      tables: [],
      charts: []
    }
  };
  public setFilename(fileName: string): SmzExcelsBuilder {
    this.excelState.workbookModel.fileName = fileName ?? 'excel';
    return this;
  }

  public setInfo(title: string): SmzExcelsBuilder {
    this.excelState.workbookModel.title = title;
    return this;
  }

  public setAuthor(author: string): SmzExcelsBuilder {
    this.excelState.workbookModel.author = author;
    return this;
  }

  public setCompany(company: string): SmzExcelsBuilder {
    this.excelState.workbookModel.company = company;
    return this;
  }

  public setComments(comments: string): SmzExcelsBuilder {
    this.excelState.workbookModel.comments = comments;
    return this;
  }

  public setGlobalDateFormat(format: string): SmzExcelsBuilder {
    this.excelState.workbookModel.globalColumnBehavior.date.format = format;
    return this;
  }

  public setGlobalNewLineSeparator(separator: string): SmzExcelsBuilder {
    this.excelState.workbookModel.globalColumnBehavior.newLineSeparator = separator;
    return this;
  }

  public setGlobalHyperlinkAsHtml(): SmzExcelsBuilder {
    this.excelState.workbookModel.globalColumnBehavior.hyperlink.isHtml = true;
    return this;
  }

  // public draft(text: string): SmzExcelsDraftBuilder {
  //   this.excelState.workbookModel.isDraft = true;

  //   this.excelState.workbookModel.watermark = {
  //     text,
  //     alpha: 0.3,
  //     textColor: SmzExcelColorDefinitions.Red,
  //     font: SmzExcelFontDefinitions.CourierNew,
  //     rotationAngle: 45,
  //     fontSize: 80
  //   };

  //   return new SmzExcelsDraftBuilder(this, this.excelState.workbookModel.watermark);
  // }

  public sheet(name: string): SmzExcelsSheetsBuilder {

    const sheet: SmzExcelTableSheet = {
      name: name?.slice(0, 30) ?? 'Excel',
      sheetType: SmzExcelTypeDefinitions.Table,
      tabIndex: this.excelState.workbookModel.tables.length + this.excelState.workbookModel.charts.length,
      theme: SmzExcelThemeDefinitions.None,
      tabColor: null,
      header: {
        data: [],
        rowHeight: 0,
        style: {
          font: SmzExcelFontDefinitions.Calibri,
          fontSize: 14,
          bold: true,
          italic: false,
          underline: false,
          fontColor: null
        }
      },
      columns: []
    };

    this.excelState.workbookModel.tables.push(sheet);

    return new SmzExcelsSheetsBuilder(this, this.excelState, sheet);
  }

  public debugMode(): SmzExcelsBuilder {
    this.excelState.isDebug = true;
    return this;
  }

  public build(): SmzExcelState {

    const size = new TextEncoder().encode(JSON.stringify(this.excelState)).length;

    if (this.excelState.isDebug) {
      /* eslint-disable no-console -- debug only */
      console.log('SmzExcelState > build');
      console.log('state', this.excelState);
      console.log('this', this);

      const kiloBytes = size / 1024;
      const megaBytes = kiloBytes / 1024;

      console.log(`Size: ${size}`);
      console.log(`-> KiloBytes: ${kiloBytes}`);
      console.log(`-> MegaBytes: ${megaBytes}`);
      /* eslint-enable no-console */
    }

    return this.excelState;
  }
}