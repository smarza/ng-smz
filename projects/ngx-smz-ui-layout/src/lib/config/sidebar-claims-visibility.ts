import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

export type MenuItemWithClaims = SmzUiMenuItem & { claims?: string[] };

/**
 * Clones the menu tree and sets `visible: false` where the host denies access via `hasClaim`.
 * Parent items with a submenu are also hidden when every child is non-visible (e.g. all denied by claims).
 * Layout shells only need `visible` / `isVisible`; authorization stays in the injected callback.
 */
export function cloneMenuItemsWithClaimVisibility(
  items: SmzUiMenuItem[] | undefined,
  hasClaim: ((claims: string[]) => boolean) | undefined
): SmzUiMenuItem[] {
  if (items == null || items.length === 0) {
    return [];
  }

  return items.map((item) => cloneMenuItemWithClaimVisibility(item, hasClaim));
}

function cloneMenuItemWithClaimVisibility(
  item: SmzUiMenuItem,
  hasClaim: ((claims: string[]) => boolean) | undefined
): SmzUiMenuItem {
  const source = item as MenuItemWithClaims;
  const cloned: SmzUiMenuItem = {
    ...source,
    items: source.items?.map((child) => cloneMenuItemWithClaimVisibility(child, hasClaim))
  };

  const claims = source.claims;

  if (claims != null && claims.length > 0 && hasClaim != null && !hasClaim(claims)) {
    cloned.visible = false;
  }

  const nestedItems = cloned.items;

  if (nestedItems != null && nestedItems.length > 0) {
    const hasAnyVisibleChild = nestedItems.some((child) => child.visible !== false);

    if (!hasAnyVisibleChild) {
      cloned.visible = false;
    }
  }

  return cloned;
}
