/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { MenuCreation } from '../models/menu-creation';

export function sortMenuItemsByLabel(menuItems: MenuCreation[], sort = false): MenuCreation[] {
  // Ordena os itens do menu com base na propriedade "label".
  const sortedItems = sort ? menuItems.sort((a, b) => (a.label || '').localeCompare(b.label || '')) : menuItems;

  // Ordena os subníveis recursivamente.
  for (const menuItem of sortedItems) {
    if (menuItem.items && menuItem.sortChildren) {
      menuItem.items = sortMenuItemsByLabel(menuItem.items, true);
    }
  }

  return sortedItems;
}