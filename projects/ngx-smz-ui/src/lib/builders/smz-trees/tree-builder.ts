import { SmzTreeMenuItem } from '../../modules/smz-trees/models/tree-menu-item';
import { SmzTreeState } from '../../modules/smz-trees/models/tree-state';
import { SmzTreeToolbarButton } from '../../modules/smz-trees/models/tree-toolbar-button';
import { SmzDataSourceTreeBuilder } from './data-source-tree-builder';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzTreeNode } from '../../modules/smz-trees/models/tree-node';
import { SmzUiTreeNode } from '@ngx-smz/ui-kit';

export class SmzTreeBuilder {
  public treeState: SmzTreeState = {
    isDebug: false,
    menu: {
      behavior: 'context-menu',
      isVisible: false,
      uniqueTypes: [],
      items: [],
      getDynamicItems: null
    },
    header: {
      isVisible: true,
      title: null,
      toolbar: {
        alignment: 'start',
        buttonType: 'square-filled',
        items: [],
        source: 'state',
        treeExpandButtons: {
          isVisible: false,
          collapseLabel: '',
          expandLabel: ''
        },
        nodeExpandButtons: {
          isVisible: false,
          collapseLabel: '',
          expandLabel: ''
        },
        treeSelectionButtons: {
          isVisible: false,
          selectAllLabel: '',
          clearSelectionLabel: '',
        },
      },
    },
    footer: {
      isVisible: false
    },
    emptyFeedback: {
      actionButton: {},
      extraInfo: null,
      image: null,
      message: 'Lista Vazia',
      isFeatured: true
    },
    dragAndDrop: {
      draggable: false,
      droppable: false,
      validateDrop: false,
      configuration: []
    },
    filter: {
      filterBy: ['label'],
      mode: 'lenient',
      show: false,
      textPlaceholder: 'Filtro...',
      styleClass: 'lg:w-4/12 flex-none md:w-6/12'
    },
    loading: {
      icon: 'fa-solid fa-circle-notch fa-spin',
      isLoading: false,
    },
    selection: {
      mode: 'single',
      propagateDown: true,
      propagateUp: true,
      expandNodes: true
    },
    content: {
      sincronize: false,
      dataTransform: null
    }
  };

  public debugMode(): SmzTreeBuilder {
    this.treeState.isDebug = true;
    return this;
  }

  public menu(): SmzTreeMenuBuilder {
    this.treeState.menu.isVisible = true;

    return new SmzTreeMenuBuilder(this);
  }

  public hideHeader(): SmzTreeBuilder {
    this.treeState.header.isVisible = false;
    return this;
  }

  public setTitle(title: string): SmzTreeBuilder {

    if (!this.treeState.header.isVisible) {
      throw new Error('You can\'t call setTitle() because the header is hidden.');
    }

    this.treeState.header.title = title;
    return this;
  }

  public toolbar(type: 'rounded-outlined' | 'rounded-filled' | 'rounded-borderless' | 'square-outlined' | 'square-filled' | 'square-borderless'): SmzTreeToolbarBuilder {

    if (!this.treeState.header.isVisible) {
      throw new Error('You can\'t call toolbar() because the header is hidden.');
    }

    this.treeState.header.toolbar.buttonType = type;
    return new SmzTreeToolbarBuilder(this);
  }

  public emptyFeedback(): SmzTreeEmptyFeedbackBuilder {
    return new SmzTreeEmptyFeedbackBuilder(this);
  }

  public dragAndDrop(): SmzTreeDragAndDropBuilder {
    this.treeState.dragAndDrop.draggable = true;
    this.treeState.dragAndDrop.droppable = true;
    return new SmzTreeDragAndDropBuilder(this);
  }

  public setSelection(mode: 'single' | 'multiple' | 'checkbox', propagateUp: boolean = true, propagateDown: boolean = true): SmzTreeBuilder {

    if (this.treeState.header.toolbar.nodeExpandButtons.isVisible) {
      throw new Error('You can\'t use Multiple or Checkbox selection mode with only nodeExpandButtons enabled.');
    }

    this.treeState.selection.mode = mode;
    this.treeState.selection.propagateUp = propagateUp;
    this.treeState.selection.propagateDown = propagateDown;
    return this;
  }

  public disableInitialNodeExpansion(): SmzTreeBuilder {

    this.treeState.selection.expandNodes = false;

    return this;
  }

  public setLoadingIcon(icon: string): SmzTreeBuilder {
    this.treeState.loading.icon = icon;
    return this;
  }

  public enableFilter(): SmzTreeBuilder {
    this.treeState.filter.show = true;
    return this;
  }

  public setFilterPlaceholder(text: string): SmzTreeBuilder {
    this.treeState.filter.textPlaceholder = text;
    return this;
  }

  public setFilterStyleClass(styleClass: string): SmzTreeBuilder {
    this.treeState.filter.styleClass = styleClass;
    return this;
  }

  public useSincronization(): SmzTreeBuilder {
    this.treeState.content.sincronize = true;
    return this;
  }

  public dataSource(): SmzDataSourceTreeBuilder<SmzTreeBuilder> {
    return new SmzDataSourceTreeBuilder<SmzTreeBuilder>(this, this.treeState.content);
  }

  public build(): SmzTreeState {

    if (this.treeState.isDebug) {
      // eslint-disable-next-line no-console -- debug build output
      console.log(this.treeState);
    }

    return this.treeState;
  }
}

export class SmzTreeToolbarBuilder {
  constructor(public treeBuilderRef: SmzTreeBuilder) {

  }

  public setAlignment(alignment: 'start' | 'end'): SmzTreeToolbarBuilder {
    this.treeBuilderRef.treeState.header.toolbar.alignment = alignment;
    return this;
  }

  public useTreeExpandButtons(expandLabel: string = '', collapseLabel: string = ''): SmzTreeToolbarBuilder {
    this.treeBuilderRef.treeState.header.toolbar.treeExpandButtons = {
      isVisible: true,
      collapseLabel: collapseLabel,
      expandLabel: expandLabel
    };
    return this;
  }

  public useTreeSelectionButtons(selectAllLabel: string = '', clearSelectionLabel: string = ''): SmzTreeToolbarBuilder {
    this.treeBuilderRef.treeState.header.toolbar.treeSelectionButtons = {
      isVisible: true,
      selectAllLabel: selectAllLabel,
      clearSelectionLabel: clearSelectionLabel,
    };

    return this;
  }

  // public useNodeExpandButtons(expandLabel: string = '', collapseLabel: string = '',
  //    expandTooltip: string = 'Expandir nó selecionado', collapseTooltip: string = 'Colapsar nó selecionado',
  //    disabledTooltip: string = 'Selecione um nó da árvore'): SmzTreeToolbarBuilder {

  //     if (this.treeBuilderRef.treeState.selection.mode !== 'single') {
  //       throw new Error(`You can only useNodeExpandButtons with the single selection mode enabled.`);
  //     }

  //   this.treeBuilderRef.treeState.header.toolbar.nodeExpandButtons = {
  //     isVisible: true,
  //     collapseLabel: collapseLabel,
  //     expandLabel: expandLabel,
  //     expandTooltip: expandTooltip,
  //     collapseTooltip: collapseTooltip,
  //     disabledTooltip: disabledTooltip
  //   };
  //   return this;
  // }

  public buttons(): SmzTreeToolbarButtonCollectionBuilder {
    this.treeBuilderRef.treeState.header.toolbar.items = [];

    return new SmzTreeToolbarButtonCollectionBuilder(this);
  }

  public get tree(): SmzTreeBuilder {
    return this.treeBuilderRef;
  }
}

export class SmzTreeToolbarButtonCollectionBuilder {
  constructor(private toolbarBuilderRef: SmzTreeToolbarBuilder) {

  }

  public button(label: string, icon: string = null): SmzTreeToolbarButtonBuilder {
    const button: SmzTreeToolbarButton = {
      label: label,
      icon: icon
    };
    this.toolbarBuilderRef.tree.treeState.header.toolbar.items.push(button);
    return new SmzTreeToolbarButtonBuilder(this, button);
  }

  public get toolbar(): SmzTreeToolbarBuilder {
    return this.toolbarBuilderRef;
  }
}

export class SmzTreeToolbarButtonBuilder {
  constructor(private buttonsCollectionRef: SmzTreeToolbarButtonCollectionBuilder, private buttonRef: SmzTreeToolbarButton) {

  }

  public setCallback(callback: (event: MouseEvent, items: SmzUiTreeNode[], nodes: SmzUiTreeNode[]) => void): SmzTreeToolbarButtonBuilder {
    this.buttonRef.callback = callback;
    return this;
  }

  public setTooltip(tooltip: string): SmzTreeToolbarButtonBuilder {
    this.buttonRef.tooltip = tooltip;
    return this;
  }

  public setColor(color: 'secondary' | 'success' | 'info' | 'warning' | 'help' | 'danger'): SmzTreeToolbarButtonBuilder {
    this.buttonRef.color = color;
    return this;
  }

  public get buttons(): SmzTreeToolbarButtonCollectionBuilder {
    return this.buttonsCollectionRef;
  }
}

export class SmzTreeEmptyFeedbackBuilder {
  constructor(public treeBuilderRef: SmzTreeBuilder) {

  }

  public setMessage(message: string): SmzTreeEmptyFeedbackBuilder {
    this.treeBuilderRef.treeState.emptyFeedback.message = message;
    return this;
  }

  public setExtraInfo(message: string): SmzTreeEmptyFeedbackBuilder {
    if (!this.treeBuilderRef.treeState.emptyFeedback.isFeatured) {
      throw Error('This feature is not compatible with \'useTreeEmptyMessage\'');
    }

    this.treeBuilderRef.treeState.emptyFeedback.extraInfo = message;
    return this;
  }

  public setImage(path: string): SmzTreeEmptyFeedbackBuilder {
    if (!this.treeBuilderRef.treeState.emptyFeedback.isFeatured) {
      throw Error('This feature is not compatible with \'useTreeEmptyMessage\'');
    }

    this.treeBuilderRef.treeState.emptyFeedback.image = path;
    return this;
  }

  public setButtonLabel(label: string): SmzTreeEmptyFeedbackBuilder {
    if (!this.treeBuilderRef.treeState.emptyFeedback.isFeatured) {
      throw Error('This feature is not compatible with \'useTreeEmptyMessage\'');
    }

    this.treeBuilderRef.treeState.emptyFeedback.actionButton.label = label;
    return this;
  }

  public setButtonCallback(callback: (event?: MouseEvent) => void): SmzTreeEmptyFeedbackBuilder {
    if (!this.treeBuilderRef.treeState.emptyFeedback.isFeatured) {
      throw Error('This feature is not compatible with \'useTreeEmptyMessage\'');
    }

    this.treeBuilderRef.treeState.emptyFeedback.actionButton.callback = callback;
    return this;
  }

  public useTreeEmptyMessage(): SmzTreeEmptyFeedbackBuilder {
    this.treeBuilderRef.treeState.emptyFeedback.isFeatured = false;
    return this;
  }

  public get tree(): SmzTreeBuilder {
    return this.treeBuilderRef;
  }
}

export class SmzTreeDragAndDropBuilder {
  constructor(public treeBuilderRef: SmzTreeBuilder) {

  }

  public canDrag(type: string): SmzTreeDropBuilder {
    this.treeBuilderRef.treeState.dragAndDrop.validateDrop = true;

    return new SmzTreeDropBuilder(type, this);
  }

  public get tree(): SmzTreeBuilder {
    return this.treeBuilderRef;
  }
}

export class SmzTreeMenuBuilder extends SmzBuilderUtilities<SmzTreeMenuBuilder> {
  protected override that = this;
  constructor(public treeBuilderRef: SmzTreeBuilder) {
    super();
  }

  public withInlineMenu(icon: string = 'fa-solid fa-gear', severity: 'primary' | 'secondary' | 'success' | 'info' | 'help' | 'danger' | 'contrast' = 'primary'): SmzTreeMenuBuilder {
    this.treeBuilderRef.treeState.menu.behavior = 'row-menu';
    this.treeBuilderRef.treeState.menu.rowMenuIcon = icon;
    this.treeBuilderRef.treeState.menu.rowMenuIconSeverity = severity;
    return this;
  }

  public withContextMenu(): SmzTreeMenuBuilder {
    this.treeBuilderRef.treeState.menu.behavior = 'context-menu';
    return this;
  }

  public setExplicitTypes(types: string[]): SmzTreeMenuBuilder {
    this.treeBuilderRef.treeState.menu.uniqueTypes = types;
    return this;
  }

  public withDynamicItems(callback: (_: SmzTreeDynamicMenuBuilder, node: SmzTreeNode<unknown>) => SmzTreeMenuItem[]): SmzTreeMenuBuilder {
    this.treeBuilderRef.treeState.menu.getDynamicItems = callback;
    return this;
  }

  public caption(label: string, icon: string = null): SmzTreeMenuItemBuilder {
    const item: SmzTreeMenuItem = { label, icon, visible: true, disabled: false };
    this.treeBuilderRef.treeState.menu.items.push(item);
    return new SmzTreeMenuItemBuilder(this, null, item);
  }

  public separator(): SmzTreeMenuBuilder {
    this.treeBuilderRef.treeState.menu.items.push({ separator: true });
    return this;
  }

  public item(label: string, icon: string = null): SmzTreeMenuItemBuilder {
    const item: SmzTreeMenuItem = { label, icon, visible: true, disabled: false };
    this.treeBuilderRef.treeState.menu.items.push(item);
    return new SmzTreeMenuItemBuilder(this, null, item);
  }

  public get tree(): SmzTreeBuilder {

    if (this.treeBuilderRef.treeState.menu.getDynamicItems === null || this.treeBuilderRef.treeState.menu.getDynamicItems === undefined) {
      this.treeBuilderRef.treeState.menu.getDynamicItems = (): SmzTreeMenuItem[] => this.treeBuilderRef.treeState.menu.items;
    }
    else if (this.treeBuilderRef.treeState.menu.uniqueTypes.length === 0) {
      throw new Error('You must set the explicit types before using dynamic items.');
    }

    return this.treeBuilderRef;
  }
}

export class SmzTreeMenuItemBuilder extends SmzBuilderUtilities<SmzTreeMenuItemBuilder> {
  protected override that = this;
  constructor(public menuBuilderRef: SmzTreeMenuBuilder, private parentRef: SmzTreeMenuItemBuilder, private itemRef: SmzTreeMenuItem) {
    super();
  }

  public setCallback<T>(callback: (item: T) => void): SmzTreeMenuItemBuilder {
    this.itemRef.callback = callback;
    return this;
  }

  public setTooltip(tooltip: string): SmzTreeMenuItemBuilder {
    this.itemRef.tooltip = tooltip;
    return this;
  }

  public hideForTypes(...params: string[]): SmzTreeMenuItemBuilder {
    this.itemRef.unallowedTypes = params;
    return this;
  }

  public showForTypes(...params: string[]): SmzTreeMenuItemBuilder {
    this.itemRef.allowedTypes = params;
    params.forEach(param => {
      if (!this.menuBuilderRef.treeBuilderRef.treeState.menu.uniqueTypes.includes(param)) {
        this.menuBuilderRef.treeBuilderRef.treeState.menu.uniqueTypes.push(param);
      }
    });
    return this;
  }

  public item(label: string, icon: string = null): SmzTreeMenuItemBuilder {
    const item: SmzTreeMenuItem = { label, icon, visible: true, disabled: false };

    if (this.itemRef.items == null) {
      this.itemRef.items = [];
    }
    this.itemRef.items.push(item);
    return new SmzTreeMenuItemBuilder(this.menuBuilderRef, this, item);
  }

  public get parent(): SmzTreeMenuItemBuilder {
    return this.parentRef;
  }

  public get menu(): SmzTreeMenuBuilder {
    return this.menuBuilderRef;
  }
}

export class SmzTreeDynamicMenuBuilder extends SmzBuilderUtilities<SmzTreeDynamicMenuBuilder> {
  protected override that = this;
  private itemsRef: SmzTreeMenuItem[] = [];

  public item(label: string, icon: string = null): SmzTreeDynamicMenuItemBuilder {
    const item: SmzTreeMenuItem = { label, icon, visible: true, disabled: false };
    this.itemsRef.push(item);
    return new SmzTreeDynamicMenuItemBuilder(this, null, item);
  }

  public separator(): SmzTreeDynamicMenuBuilder {
    this.itemsRef.push({ separator: true });
    return this;
  }

  public build(): SmzTreeMenuItem[] {
    return this.itemsRef;
  }

}

export class SmzTreeDynamicMenuItemBuilder extends SmzBuilderUtilities<SmzTreeDynamicMenuItemBuilder> {
  protected override that = this;
  constructor(private menuBuilderRef: SmzTreeDynamicMenuBuilder, private parentRef: SmzTreeDynamicMenuItemBuilder, private itemRef: SmzTreeMenuItem) {
    super();
  }

  public setCallback<T>(callback: (item: T) => void): SmzTreeDynamicMenuItemBuilder {
    this.itemRef.callback = callback;
    return this;
  }

  public setTooltip(tooltip: string): SmzTreeDynamicMenuItemBuilder {
    this.itemRef.tooltip = tooltip;
    return this;
  }

  public hideForTypes(...params: string[]): SmzTreeDynamicMenuItemBuilder {
    this.itemRef.unallowedTypes = params;
    return this;
  }

  public showForTypes(...params: string[]): SmzTreeDynamicMenuItemBuilder {
    this.itemRef.allowedTypes = params;
    return this;
  }

  public item(label: string, icon: string = null): SmzTreeDynamicMenuItemBuilder {
    const item: SmzTreeMenuItem = { label, icon, visible: true, disabled: false };

    if (this.itemRef.items === null || this.itemRef.items === undefined) {
      this.itemRef.items = [];
    }
    this.itemRef.items.push(item);
    return new SmzTreeDynamicMenuItemBuilder(this.menuBuilderRef, this, item);
  }

  public get parent(): SmzTreeDynamicMenuItemBuilder {
    return this.parentRef;
  }

  public get menu(): SmzTreeDynamicMenuBuilder {
    return this.menuBuilderRef;
  }

}

export class SmzTreeDropBuilder {
  constructor(private typeRef: string, private parentBuilderRef: SmzTreeDragAndDropBuilder) {

  }

  public into(...types: string[]): SmzTreeDragAndDropBuilder {
    this.parentBuilderRef.treeBuilderRef.treeState.dragAndDrop.validateDrop = true;
    types.forEach(x => {
      if (this.parentBuilderRef.treeBuilderRef.treeState.dragAndDrop.configuration === null || this.parentBuilderRef.treeBuilderRef.treeState.dragAndDrop.configuration === undefined) {
        this.parentBuilderRef.treeBuilderRef.treeState.dragAndDrop.configuration = [];
      }
      this.parentBuilderRef.treeBuilderRef.treeState.dragAndDrop.configuration.push({ dragType: this.typeRef, dropType: x});
    });
    return this.parentBuilderRef;
  }
}