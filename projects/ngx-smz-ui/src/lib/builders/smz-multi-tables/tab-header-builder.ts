import { SmzMultiTablesTab } from '../../modules/smz-multi-tables/multi-tables.state';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzMultiTablesTabBuilder } from './tab-builder';

export class SmzMultiTablesTabHeaderBuilder extends SmzBuilderUtilities<SmzMultiTablesTabHeaderBuilder> {

  protected override that = this;
  constructor(private builderRef: SmzMultiTablesTabBuilder, private tabRef: SmzMultiTablesTab) {
    super();
  }

  public setStyleClass(styleClass: string): SmzMultiTablesTabHeaderBuilder {
    this.tabRef.styleClass = styleClass;
    return this.that;
  }

  public setName(name: string): SmzMultiTablesTabHeaderBuilder {
    this.tabRef.header.label.name = name;
    return this.that;
  }

  public setNameStyleClass(styleClass: string): SmzMultiTablesTabHeaderBuilder {
    this.tabRef.header.label.styleClass = styleClass;
    return this.that;
  }

  public setIcon(icon: string): SmzMultiTablesTabHeaderBuilder {
    this.tabRef.header.icon.isVisible = true;
    this.tabRef.header.icon.name = icon;
    return this.that;
  }

  public setIconStyleClass(styleClass: string): SmzMultiTablesTabHeaderBuilder {
    this.tabRef.header.icon.styleClass = styleClass;
    return this.that;
  }

  public get header(): SmzMultiTablesTabBuilder {
    return this.builderRef;
  }
}
