# Build Errors Baseline (T009)

**Date**: 2026-03-04  
**Command**: `npm run build-prod-smz-ui`  
**Purpose**: Document current build errors for ngx-smz-ui after Phase 3 (zero lint); baseline for Phase 4 fixes.

## Summary

- **Total errors**: 70+ TypeScript compilation errors
- **Categories**: Form control types, generic/unknown constraints, Record/index signatures, template types, Chart.js types, HostListener signature

## Error Categories

### 1. Form control type mismatches (templates)

Components expose `control` as `{}` or `AbstractControl` but template binds to `[formControl]="control"` (expects `FormControl`) or `[control]="control"` for validation (expects `AbstractControl`). Fix: ensure component declares `control` as `FormControl` or `AbstractControl` and that template types align.

**Files**: input-password, calendar, dropdown, file-upload, input-currency, checkbox, checkbox-group, input-switch, input-mask, input-number, input-tag-area, input-content-mask, input-autocomplete-tag-area.

### 2. Generic / Record constraints

- `form-viewdata.ts`: `getData<T>()` — T needs `extends Record<string, unknown>` for deepMerge.
- `group-by.pipe.ts`, `inject-component.directive.ts`: `unknown` not assignable to `Record<string, unknown>` (index signature).
- `removeElementFromArray` calls: `SmzUiBlockConfig[]`, `DynamicDialogRef[]` not assignable to `Record<string, unknown>[]`.
- Various `.applyData()` / `.component()`: ClaimDetails, RolesDetails, TenantDetails, Component types need to satisfy `Record<string, unknown>` or API type.

### 3. unknown property access

- `dialog-footer.component.ts`: `instance?.form`, `instance?.isValid`, `err`, `button?.blockUi?.successAction`, etc.
- `roles-page.component.html`: `claim.name` on unknown.
- `smz-export-dialog.service.ts`: `item.field`, `item.header`.
- `smz-comments`: `data.comment`.
- `unique-filter.pipe.ts`, `initial.pipe.ts`, `tail.pipe.ts`: argument types.

### 4. Dropdown / visibility

- `dropdown.component.ts`: `SmzDropDownControl<unknown>` passed where `SmzCheckBoxControl` expected (registryDependsOnData, setValue). Likely shared visibility API; need overload or union.

### 5. File upload event

- `file-upload.component`: `Event` vs `Event & { srcElement?: HTMLInputElement }` for `onInputFiles($event)`.

### 6. input-list-inline-crud

- `defaultValue: this.defaultValue` — `unknown` not assignable to `string` (SmzTextControl.defaultValue).

### 7. input-autocomplete-tag-area

- DOMRect mock missing `toJSON`; `selectionEnd` on HTMLElement (use HTMLInputElement/HTMLTextAreaElement); custom control type vs FormControl.

### 8. table-context.pipe

- `mergeDeep(state, inputState)` — SmzTableState vs Record<string, unknown>.

### 9. dynamicdialog-injector

- `WeakMap<unknown, unknown>` — Type 'unknown' does not satisfy the constraint 'object'.

### 10. smz-features.service

- Spread types from non-object; `feature.data as { items$: unknown; state: unknown }` and similar casts.

### 11. dialog-builder / smz-dialogs models

- `formBuilder as { _state: SmzForm<TResponse> }`; feature.data union type too narrow (table, document, form data).

### 12. layouts-builder / ui-builder

- `mergeClone(defaultSmzLayoutsConfig, config)` — config is Record, missing required `loader`; `mergeClone(this._state.rbkUtils, config)` — NgxRbkUtilsConfig.

### 13. base-ui-definition-builder

- `template` row type `string` not assignable to SmzTemplate literal union.

### 14. tree-nodes-utility-builder

- `SmzTreeNode<unknown>` not assignable to `SmzTreeNode<TNodeData>`; applyToNodeAndChildren needs generic propagation.

### 15. document-content / document table

- `component` type; `Observable<unknown>` vs `Observable<any[]>`.

### 16. server-image-to-base64.directive

- `@HostListener('click', ['$event'])` — Expected 0 arguments, but got 1.

### 17. Charts (linear-dataset-builder, linear-date-data-builder, linear-chart-builder)

- Chart type literal; ChartData/ChartDataset types; find() predicate type.

### 18. source-builder (smz-cards)

- `hasGroupOfClaimAccess(this.allowed)` — argument type `unknown` vs `TypedSelector<boolean>`.

---

## Execution Plan (T010)

1. **Batch 1**: Form control types — ensure all form components declare `control` as `FormControl<any>` or `AbstractControl` and templates use compatible bindings.
2. **Batch 2**: Pipes and common — group-by, unique-filter, initial, tail, inject-component; getProperty/Reflect.get and array input types.
3. **Batch 3**: Dialogs — dialog-footer (instance, err, button types), smz-features.service, smz-dialogs.service, dialog-builder, dynamicdialog-injector; SmzDialogFeature.data union.
4. **Batch 4**: Forms modules — form-viewdata, dropdown (visibility API), file-upload event, input-list-inline-crud, input-autocomplete-tag-area; table-context.pipe.
5. **Batch 5**: Builders and access — tree-nodes, base-ui-definition, layouts-builder, ui-builder, document-content, table; update-*-dialog applyData/component; roles-page; export-dialog; comments; server-image directive.
6. **Batch 6**: Charts and cards — linear-dataset, linear-date-data, linear-chart-builder; source-builder.

After each batch: run `npm run build-prod-smz-ui` and `npm run lint:smz-ui`.
