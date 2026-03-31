/**
 * Canonical **catalog action `name`** strings for SMZ json-render documents (**FR-001**, **data-model.md**).
 * Single source of truth for validation, authoring, and host **`actionName`** typing.
 *
 * Add new first-class product actions here when they become part of the supported vocabulary; versioned
 * **`ActionCatalogDefinition`** snapshots list which of these (and any app-specific extensions) apply per document.
 *
 * `@ngx-smz/ui-spec-render` re-exports these symbols for the render pipeline; it does not own the canonical list.
 */
export const JSON_RENDER_CATALOG_ACTION_NAMES = [
  'apiCall',
  'dispatch',
  'export_data',
  'navigate',
  'setState',
  'submit_form',
  'submitForm',
  'validateForm',
] as const;

export type JsonRenderCatalogActionName = (typeof JSON_RENDER_CATALOG_ACTION_NAMES)[number];

export function isJsonRenderCatalogActionName(value: string): value is JsonRenderCatalogActionName {
  return (JSON_RENDER_CATALOG_ACTION_NAMES as readonly string[]).includes(value);
}

/**
 * Catalog action names emitted as **`SmzOtherNamedCatalogRendererActionEvent`** from the declarative host
 * (Button path), after dedicated branches (**`submit_form`** / **`submitForm`**, **`validateForm`**, **`navigate`**).
 */
export const JSON_RENDER_HOST_OTHER_CATALOG_ACTION_NAMES = ['apiCall', 'dispatch', 'export_data', 'setState'] as const;

export type JsonRenderHostOtherCatalogActionName =
  (typeof JSON_RENDER_HOST_OTHER_CATALOG_ACTION_NAMES)[number];

export function isJsonRenderHostOtherCatalogActionName(
  value: string,
): value is JsonRenderHostOtherCatalogActionName {
  return (JSON_RENDER_HOST_OTHER_CATALOG_ACTION_NAMES as readonly string[]).includes(value);
}
