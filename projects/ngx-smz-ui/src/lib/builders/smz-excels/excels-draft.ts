import { SmzExcelFontDefinitions } from '../../modules/smz-excels/models/smz-excel-definitions';
import { SmzExcelWatermarkSheet } from '../../modules/smz-excels/models/smz-excel-table';
import { SmzExcelsBuilder } from './excels-builder';

export class SmzExcelsDraftBuilder {

  constructor(private builderRef: SmzExcelsBuilder, private draftStateRef: SmzExcelWatermarkSheet) {

  }

  // public setOpacity(opacity: number): SmzExcelsDraftBuilder {
  //   this.draftStateRef.alpha = opacity;
  //   return this;
  // }

  public setColor(hexColor: string): SmzExcelsDraftBuilder {
    this.draftStateRef.fontColor = hexColor;
    return this;
  }

  public setFont(font: SmzExcelFontDefinitions): SmzExcelsDraftBuilder {
    this.draftStateRef.font = font;
    return this;
  }

  public setRotationAngle(rotationAngle: number): SmzExcelsDraftBuilder {
    this.draftStateRef.rotationAngle = rotationAngle;
    return this;
  }

  public setFontSize(fontSize: number): SmzExcelsDraftBuilder {
    this.draftStateRef.fontSize = fontSize;
    return this;
  }


  public get excels(): SmzExcelsBuilder {
    return this.builderRef;
  }
}
