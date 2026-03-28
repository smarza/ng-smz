/**
 * Field nodes are rendered by the form subtree (`Form` + `smz-form-group`); the json node host does not
 * paint them directly in the layout switch.
 */
export function isDeclarativeFieldNodeType(type: string): boolean {
  if (type === 'Input') {
    return true;
  }

  if (type === 'Checkbox') {
    return true;
  }

  return false;
}
