import { SmzExcelFontDefinitions } from '../../modules/smz-excels/models/smz-excel-definitions';
import { SmzExcelStyle } from '../../modules/smz-excels/models/smz-excel-table';

export class SmzExcelsStylesBuilder<T> {


  constructor(private builderRef: T, private styleStateRef: SmzExcelStyle) {

  }

  public setFont(font: SmzExcelFontDefinitions): SmzExcelsStylesBuilder<T> {
    this.styleStateRef.font = font;
    return this;
  }

  public setFontSize(fontSize: number): SmzExcelsStylesBuilder<T> {
    this.styleStateRef.fontSize = fontSize;
    return this;
  }

  public enableBold(): SmzExcelsStylesBuilder<T> {
    this.styleStateRef.bold = true;
    return this;
  }

  public enableItalic(): SmzExcelsStylesBuilder<T> {
    this.styleStateRef.italic = true;
    return this;
  }

  public get apply(): T {
    return this.builderRef;
  }
}
