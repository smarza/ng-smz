/**
 * Handle created by `SmzTableBuilder.useSelectionHandle()` to control the row selection of a table from outside
 * of the component, ie. to clear it after a batch was processed. It is bound to the table once it is rendered.
 */
export class SmzTableSelectionHandle<TData = unknown> {
  private controls: { clear: () => void; get: () => unknown } | null = null;

  /** Used by the table component. Not meant to be called by consumers. */
  public attach(controls: { clear: () => void; get: () => unknown } | null): void {
    this.controls = controls;
  }

  /** True once the table component is rendered and bound to this handle */
  public get isAttached(): boolean {
    return this.controls !== null;
  }

  /** Clears the current selection (multiple or single mode) and notifies the selection callback */
  public clear(): void {
    this.controls?.clear();
  }

  /** Current selection: an array in 'multiple' mode, the item or null in 'single' mode */
  public get selection(): TData[] | TData | null {
    return (this.controls?.get() as TData[] | TData | null) ?? null;
  }
}
