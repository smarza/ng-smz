import { signal, WritableSignal } from '@angular/core';
import { LayoutConfig } from '@ngx-smz/layout';

/** O modo do menu e as larguras da sidebar entram por `.withMenu(...)` em `app.config.ts`. */
export const appLayout: WritableSignal<LayoutConfig> = signal<LayoutConfig>({
  darkTheme: false,
  showSidebar: true
});
