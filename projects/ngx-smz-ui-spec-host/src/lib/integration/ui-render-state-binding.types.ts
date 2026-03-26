/**
 * Host-observable two-way binding events for protocol fields mapped to SMZ form controls (**User Story 3b**).
 *
 * `path` uses the same JSON Pointer–style strings as `{ "$bindState": "/path" }` in the normative protocol.
 */
export interface UiRenderStateBindingDescriptor {
  readonly formId: string;
  readonly controlName: string;
  readonly statePath: string;
}

/**
 * Emitted when a bound control’s value changes so the host can patch application or NGXS state.
 */
export interface UiRenderStateBindingPatchEvent {
  readonly type: 'state_patch';
  readonly path: string;
  readonly value: unknown;
}
