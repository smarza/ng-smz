import { MenuItem } from 'primeng/api';

export type MenuItemWithClaims = MenuItem & { claims?: string[] };

/**
 * Clones the menu tree and sets `visible: false` where the host denies access via `hasClaim`.
 * Layout shells only need `visible` / `isVisible`; authorization stays in the injected callback.
 */
export function cloneMenuItemsWithClaimVisibility(
  items: MenuItem[] | undefined,
  hasClaim: ((claims: string[]) => boolean) | undefined
): MenuItem[] {
  if (items == null || items.length === 0) {
    return [];
  }

  return items.map((item) => cloneMenuItemWithClaimVisibility(item, hasClaim));
}

function cloneMenuItemWithClaimVisibility(
  item: MenuItem,
  hasClaim: ((claims: string[]) => boolean) | undefined
): MenuItem {
  const source = item as MenuItemWithClaims;
  const cloned: MenuItem = {
    ...source,
    items: source.items?.map((child) => cloneMenuItemWithClaimVisibility(child, hasClaim))
  };

  const claims = source.claims;

  if (claims != null && claims.length > 0 && hasClaim != null && !hasClaim(claims)) {
    cloned.visible = false;
  }

  return cloned;
}
