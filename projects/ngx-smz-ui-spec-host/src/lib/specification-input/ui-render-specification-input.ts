/**
 * Canonical renderer input (**FR-011**): static JSON documents and fluent `Build()` output are the same
 * logical type at this boundary—no source-specific adapters.
 *
 * Values are plain JSON trees (parsed objects); use {@link normalizeUiRenderSpecificationInput} before
 * validation when you need a stable clone.
 */
export type UiRenderSpecificationInput = unknown;

/**
 * Returns a deep-cloned plain object suitable for validation. JSON and in-memory `Build()` graphs that are
 * semantically equivalent normalize to the same structural value for {@link validateUiSpecification}.
 */
export function normalizeUiRenderSpecificationInput(input: UiRenderSpecificationInput): unknown {
  return JSON.parse(JSON.stringify(input)) as unknown;
}
