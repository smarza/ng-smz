import type { SmzNodeType } from '../../types/json-render-spec.types';

export function isDeclarativeFieldNodeType(type: SmzNodeType): boolean {
  if (type === 'smz.field.email') {
    return true;
  }

  if (type === 'smz.field.password') {
    return true;
  }

  if (type === 'smz.field.checkbox') {
    return true;
  }

  return false;
}
