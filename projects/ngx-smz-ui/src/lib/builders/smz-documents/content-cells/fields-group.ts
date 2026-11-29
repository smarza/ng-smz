/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access -- cloneDeep(documentState.config) */
import cloneDeep from 'lodash-es/cloneDeep';
import { SmzDocumentCell } from '../../../modules/smz-documents/models/smz-document';
import { SmzDocumentFeatureDefinitions, SmzDocumentFieldGroup, SmzDocumentFieldsGroup } from '../../../modules/smz-documents/models/smz-document-features';
import { SmzDocumentBaseCellBuilder, SmzDocumentWidthTypes } from '../document-base-cell';
import { SmzDocumentBuilder } from '../document-builder';
import { SmzDocumentRowBuilder } from '../document-content';

export class SmzCellFieldsGroupBuilder extends SmzDocumentBaseCellBuilder<SmzCellFieldsGroupBuilder> {
  protected override that = this;
  constructor(
    public override rowBuilderRef: SmzDocumentRowBuilder,
    public override cellRef: SmzDocumentCell,
    public override cellData: SmzDocumentFieldsGroup,
    public override documentBuilderRef: SmzDocumentBuilder
  ) {
    super(rowBuilderRef, cellRef, cellData, documentBuilderRef);
    const defaultConfig = cloneDeep(this.documentBuilderRef.documentState.config);
    cellData.container = { styles: defaultConfig.fieldsGroup.container };
  }

  public overrideContainerStyles(styleClass: string): SmzCellFieldsGroupBuilder {
    this.cellData.container.styles = styleClass;
    return this.that;
  }

  public addContainerStyles(styleClass: string): SmzCellFieldsGroupBuilder {
    this.cellData.container.styles += ' ' + styleClass;
    return this.that;
  }

  public useBorder(): SmzCellFieldsGroupBuilder {
    return this.addContainerStyles('smz-document-border');
  }

  public setBackgroundColor(color: string): SmzCellFieldsGroupBuilder {
    this.cellData.container.background = `${color} !important`;
    return this.that;
  }

  public addField(text: string, label?: string): SmzCellFieldGroupBuilder {
    return new SmzCellFieldGroupBuilder(this, text, label, this.documentBuilderRef);
  }

}

export class SmzCellFieldGroupBuilder {
  private fieldGroupData: SmzDocumentFieldGroup;
  constructor(
    public groupBuilderRef: SmzCellFieldsGroupBuilder,
    text: string,
    label: string,
    public documentBuilderRef: SmzDocumentBuilder
  ) {
    const defaultConfig = cloneDeep(this.documentBuilderRef.documentState.config);

    this.fieldGroupData = {
      type: SmzDocumentFeatureDefinitions.FIELD,
      container: { styles: defaultConfig.fields.container },
      label: { value: label, isVisible: label !== null && label !== undefined, styles: defaultConfig.fields.label },
      text: { value: text, styles: defaultConfig.fields.text },
      flexWidth: 'flex-1'
    };

    this.groupBuilderRef.cellData.fields.push(this.fieldGroupData);
  }

  public setWidth(width: SmzDocumentWidthTypes): SmzCellFieldGroupBuilder {
    const newStyle = width === 'auto' ? 'flex-1' : `${width}`;
    this.fieldGroupData.flexWidth = newStyle;
    return this;
  }


  public overrideContainerStyles(styleClass: string): SmzCellFieldGroupBuilder {
    this.fieldGroupData.container.styles = styleClass;
    return this;
  }

  public overrideLabelStyles(styleClass: string): SmzCellFieldGroupBuilder {
    this.fieldGroupData.label.styles = styleClass;
    return this;
  }

  public overrideTextStyles(styleClass: string): SmzCellFieldGroupBuilder {
    this.fieldGroupData.text.styles = styleClass;
    return this;
  }

  public addContainerStyles(styleClass: string): SmzCellFieldGroupBuilder {
    this.fieldGroupData.container.styles += ' ' + styleClass;
    return this;
  }

  public useBorder(): SmzCellFieldGroupBuilder {
    return this.addContainerStyles('smz-document-border');
  }

  public addLabelStyles(styleClass: string): SmzCellFieldGroupBuilder {
    this.fieldGroupData.label.styles += ' ' + styleClass;
    return this;
  }

  public addTextStyles(styleClass: string): SmzCellFieldGroupBuilder {
    this.fieldGroupData.text.styles += ' ' + styleClass;
    return this;
  }

  public setBackgroundColor(color: string): SmzCellFieldGroupBuilder {
    this.fieldGroupData.container.background = `${color} !important`;
    return this;
  }

  public setLabelColor(color: string): SmzCellFieldGroupBuilder {
    this.fieldGroupData.label.color = `${color} !important`;
    return this;
  }

  public setTextColor(color: string): SmzCellFieldGroupBuilder {
    if (this.fieldGroupData.text.color !== null && this.fieldGroupData.text.color !== undefined) {
      throw new Error('You already set the text color on the group field');
    }

    this.fieldGroupData.text.color = `${color} !important`;
    return this;
  }

  public useCentralized(): SmzCellFieldGroupBuilder {
    this.fieldGroupData.container.styles += ' items-center';
    this.fieldGroupData.label.styles += ' text-center';
    this.fieldGroupData.text.styles += ' text-center';
    return this;
  }

  public useBold(): SmzCellFieldGroupBuilder {
    this.fieldGroupData.text.fontWeight = '700 !important';
    return this;
  }

  public useAlert(): SmzCellFieldGroupBuilder {
    if (this.fieldGroupData.text.color !== null && this.fieldGroupData.text.color !== undefined) {
      throw new Error('You can\'t use alert on the group field, because it will override your previous text color choice (setTextColor).');
    }

    this.fieldGroupData.text.color = 'var(--smz-document-field-alert-color, red) !important';
    return this;
  }

  public get group(): SmzCellFieldsGroupBuilder {
    return this.groupBuilderRef;
  }

}
