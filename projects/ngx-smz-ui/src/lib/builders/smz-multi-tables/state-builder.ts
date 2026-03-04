import { cloneDeep } from 'lodash-es';
import { SmzMultiTablesState, SmzMultiTablesTab } from '../../modules/smz-multi-tables/multi-tables.state';
import { SmzMultiTablesTabBuilder } from './tab-builder';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { generateGUID } from '../../common/utils/guid-generator';

export class SmzMultiTablesBuilder extends SmzBuilderUtilities<SmzMultiTablesBuilder> {
  protected override that = this;
  public multiTablesState: SmzMultiTablesState = {
    isDebug: false,
    styleClass: '',
    tabs: []
  };

  public setTitle(styleClass: string): SmzMultiTablesBuilder {
    this.multiTablesState.styleClass = styleClass;
    return this.that;
  }


  public tab(label: string): SmzMultiTablesTabBuilder {
    const id = generateGUID();
    const newTab: SmzMultiTablesTab = {
      _id: id,
      _originalId: id,
      _isDuplicated: false,
      allowDuplication: false,
      styleClass: '',
      selected: null,
      closable: null,
      header: {
        styleClass: '',
        label: {
          name: 'header',
          styleClass: ''
        },
        icon: {
          isVisible: false,
          name: '',
          styleClass: ''
        }
      },
      table: {
        state: null,
        items$: null
      }
    };

    this.multiTablesState.tabs.push(newTab);

    return new SmzMultiTablesTabBuilder(this, newTab, label);
  }

  public debugMode(): SmzMultiTablesBuilder {
    this.multiTablesState.isDebug = true;
    return this.that;
  }

  public build(): SmzMultiTablesState {

    if (this.multiTablesState.isDebug) {
      /* eslint-disable-next-line no-console, @typescript-eslint/no-unsafe-call -- debug only */
      console.log(cloneDeep(this.multiTablesState));
    }

    return this.multiTablesState;
  }
}