import { SmzTableState } from './table-state';

/**
 * Says whether a body row of `smz-ui-table` reacts to a click, so that only then it
 * gets the `p-selectable-row` class (hand cursor). A row reacts when it has a click
 * callback, expands on click or the table has row selection. Without any of them the
 * row keeps the default cursor and its text can be selected (smarza/ng-smz#153).
 */
export function isSmzTableRowInteractive(state: Pick<SmzTableState, 'actions' | 'caption'> | null | undefined): boolean {
  const rowBehavior = state?.actions?.rowBehavior;
  const isClickable = rowBehavior?.isClickable === true && rowBehavior.clickCallback != null;
  const expandsOnClick = rowBehavior?.expandRowOnClick === true;
  const isSelectable = state?.caption?.rowSelection?.isEnabled === true;
  return isClickable || expandsOnClick || isSelectable;
}
