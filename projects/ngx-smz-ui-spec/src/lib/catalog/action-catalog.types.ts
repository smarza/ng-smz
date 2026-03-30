/**
 * Versioned action catalog: identity, per-action parameter contracts, and optional **kind** allowlist
 * for documents validated against a specific catalog snapshot (**FR-001**, **data-model.md**).
 */

/**
 * Parameter contract for one catalog **action name** (minimal v1: required keys only).
 */
export interface CatalogActionParameterContract {
  /**
   * `params` keys that MUST be present (when this action appears on an element).
   * Nested shape validation is deferred to catalog consumers / richer schemas.
   */
  readonly requiredParams?: readonly string[];
}

/**
 * A catalog snapshot used at validation time: **id + version** identity and a map of **action name → contract**.
 */
export interface ActionCatalogDefinition {
  readonly catalogId: string;
  readonly catalogVersion: string;
  readonly actions: Readonly<Record<string, CatalogActionParameterContract>>;
  /**
   * When set and non-empty, every element `type` in the document must be listed here
   * (subset of protocol kinds, or extended names agreed for the catalog).
   */
  readonly allowedElementKinds?: readonly string[];
}
