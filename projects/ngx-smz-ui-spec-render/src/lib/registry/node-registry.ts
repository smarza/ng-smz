import type { SmzNodeType } from '../types/json-render-spec.types';

/**
 * Broad category used internally for tests and future extension points.
 */
export type SmzNodeRenderCategory = 'layout' | 'form' | 'field' | 'action' | 'content';

const registry: Readonly<Record<SmzNodeType, SmzNodeRenderCategory>> = {
  'smz.page': 'layout',
  'smz.centered-container': 'layout',
  'smz.stack': 'layout',
  'smz.row': 'layout',
  'smz.card': 'layout',
  'smz.heading': 'content',
  'smz.text': 'content',
  'smz.tag': 'content',
  'smz.form': 'form',
  'smz.field.email': 'field',
  'smz.field.password': 'field',
  'smz.field.checkbox': 'field',
  'smz.button': 'action',
  'smz.link': 'action',
};

/**
 * Maps each catalog type to a coarse render category (registry pattern for FR-003).
 */
export class SmzNodeRegistry {
  public getCategory(type: SmzNodeType): SmzNodeRenderCategory {
    return registry[type];
  }
}

export const smzNodeRegistry = new SmzNodeRegistry();
