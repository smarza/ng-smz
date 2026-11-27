import { SMZ_TOKENS, SmzTheme, SmzThemeMode, smzThemeCssBlocks } from '@ngx-smz/ui-kit';

let componentVars: Set<string> | null = null;

/**
 * CSS that shows a theme in one fixed mode inside a container, whatever the mode of the page and of the theme
 * scopes around it: every primitive and semantic variable of the theme in that mode, plus the component variables
 * the theme itself overrides, declared on the container. Used by the small previews of the preset gallery, where
 * light and dark are side by side.
 */
export function smzThemePreviewCss(theme: SmzTheme, mode: SmzThemeMode, selector: string): string {
  componentVars ??= new Set(SMZ_TOKENS.filter((item) => item.layer === 'component').map((item) => item.cssVar));
  const full = smzThemeCssBlocks(theme, { full: true });
  const own = smzThemeCssBlocks(theme);
  const declarations = mode === 'dark' ? { ...full.light, ...full.dark } : full.light;
  const overridden = mode === 'dark' ? { ...own.light, ...own.dark } : own.light;
  const lines: string[] = [];
  for (const [name, value] of Object.entries(declarations)) {
    if (componentVars.has(name) && !(name in overridden)) continue;
    lines.push(`  ${name}: ${value};`);
  }

  return `${selector} {\n${lines.join('\n')}\n}\n`;
}
