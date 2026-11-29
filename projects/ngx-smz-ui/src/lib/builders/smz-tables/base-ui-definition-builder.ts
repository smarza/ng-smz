import { SmzColumns } from '../../common/models/templates';
import { InputConversionOptions } from '../smz-dialogs/dialog-input-conversion';

import { getSmzTemplate } from '../smz-forms/form-group-builder';

export { getSmzTemplate };

export class SmzBaseUiDefinitionBuilder {
  protected updateEntity: Record<string, unknown>;
  protected uiDefinitionOptions: InputConversionOptions = {fieldsToConvert : [], fieldsWithLayoutTemplates: [], fieldsToUseSelectors: [], fieldsToIgnore: []};

  public forEntity(entity: Record<string, unknown>): SmzBaseUiDefinitionBuilder {
    this.updateEntity = entity;
    return this;
  }

  public ignore(...properties: string[]): SmzBaseUiDefinitionBuilder {
    properties.forEach(property => {
      if (this.uiDefinitionOptions.fieldsToIgnore.indexOf(property) === -1) {
        this.uiDefinitionOptions.fieldsToIgnore.push(property);
      }
    });

    return this;
  }

  public rename(originalName: string, newName: string): SmzBaseUiDefinitionBuilder {
    const field = this.uiDefinitionOptions.fieldsToConvert.find(x => x.originalName === originalName);
    if (field === null || field === undefined) {
      this.uiDefinitionOptions.fieldsToConvert.push({originalName, newName});
    }
    else {
      throw Error(`rename already used for the property name ${originalName}`);
    }
    return this;
  }

  public useSelector(propertyName: string, selector: () => unknown): SmzBaseUiDefinitionBuilder {
    const field = this.uiDefinitionOptions.fieldsToUseSelectors.find(x => x.propertyName === propertyName);
    if (field === null || field === undefined) {
      this.uiDefinitionOptions.fieldsToUseSelectors.push({propertyName, selector});
    }
    else {
      throw Error(`useSlector already used for the property name ${propertyName}`);
    }

    return this;
  }

  public reorder(...properties: string[]): SmzBaseUiDefinitionBuilder {
    this.uiDefinitionOptions.fieldsToOverwriteOrder = properties;

    return this;
  }

  public useLayout(field: string, template: 'EXTRA_SMALL' | 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE',
    columns: SmzColumns | null = null): SmzBaseUiDefinitionBuilder {
    this.uiDefinitionOptions.fieldsWithLayoutTemplates.push({propertyName: field, template: getSmzTemplate(template, columns)});
    return this;
  }


}

