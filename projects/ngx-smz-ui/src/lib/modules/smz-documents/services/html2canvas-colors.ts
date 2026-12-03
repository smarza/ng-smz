import { SMZ_DARK_ROOT_SELECTORS } from '@ngx-smz/ui-kit';

/**
 * html2canvas 1.x (used by html2pdf.js and by jsPDF `html()`) only parses `rgb()`, `rgba()`, `hsl()`, `hsla()`,
 * hex and named colours. The token utilities of `@ngx-smz/ui-kit` use `color-mix()`, which browsers report in
 * computed styles as `color(srgb …)`, and themes may use `oklch()`, `lab()` and similar. html2canvas throws on them
 * ("Attempting to parse an unsupported color function") and the PDF is never generated.
 *
 * These helpers run inside html2canvas `onclone`: they rewrite, as inline `!important` declarations on the cloned
 * elements only, every computed colour html2canvas reads into `rgb()`/`rgba()`. The page itself is not touched.
 */

/** Colour functions html2canvas 1.x cannot parse. Computed values hold them without nested parentheses. */
const UNSUPPORTED_COLOR_FUNCTION = /\b(?:color|oklab|oklch|lab|lch|hwb)\([^()]*\)/gi;

/** CSS properties whose computed value html2canvas parses as, or as containing, a colour. */
export const SMZ_HTML2CANVAS_COLOR_PROPERTIES: readonly string[] = [
  'color',
  'background-color',
  'background-image',
  'border-top-color',
  'border-right-color',
  'border-bottom-color',
  'border-left-color',
  'outline-color',
  'text-decoration-color',
  'box-shadow',
  'text-shadow',
  '-webkit-text-stroke-color',
  'fill',
  'stroke',
];

/** Resolves a colour the parser does not handle (for example `oklch(…)`) to `[r, g, b, a]` (0–255, alpha 0–1). */
export type SmzColorResolver = (color: string) => [number, number, number, number] | null;

const clamp255 = (value: number): number => Math.max(0, Math.min(255, Math.round(value * 255)));

const formatRgb = (r: number, g: number, b: number, a: number): string => {
  const alpha = Math.max(0, Math.min(1, a));
  return alpha >= 1 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${Number(alpha.toFixed(4))})`;
};

/** Parses `color(srgb r g b [/ a])` with channels as numbers (0–1) or percentages. Returns null for anything else. */
export function smzParseSrgbColorFunction(value: string): string | null {
  const match = /^color\(\s*srgb\s+([^)]*)\)$/i.exec(value.trim());
  if (!match) {
    return null;
  }

  const [channelsPart, alphaPart] = match[1].split('/');
  const channels = channelsPart.trim().split(/\s+/);
  if (channels.length !== 3) {
    return null;
  }

  const toUnit = (token: string): number | null => {
    if (token === 'none') {
      return 0;
    }
    const isPercent = token.endsWith('%');
    const parsed = Number.parseFloat(token);
    if (Number.isNaN(parsed)) {
      return null;
    }
    return isPercent ? parsed / 100 : parsed;
  };

  const units = channels.map(toUnit);
  if (units.some((unit) => unit === null)) {
    return null;
  }

  const alpha = alphaPart === undefined ? 1 : toUnit(alphaPart.trim());
  if (alpha === null) {
    return null;
  }

  return formatRgb(clamp255(units[0] as number), clamp255(units[1] as number), clamp255(units[2] as number), alpha);
}

/**
 * Replaces every colour function html2canvas cannot parse inside a computed CSS value (a colour, a shadow list,
 * a gradient) with `rgb()`/`rgba()`. Returns the value unchanged when there is nothing to replace, and leaves a
 * function in place when neither the sRGB parser nor `resolve` can convert it.
 */
export function smzToHtml2CanvasColors(value: string, resolve?: SmzColorResolver): string {
  if (!value) {
    return value;
  }

  return value.replace(UNSUPPORTED_COLOR_FUNCTION, (fn) => {
    const srgb = smzParseSrgbColorFunction(fn);
    if (srgb) {
      return srgb;
    }
    const resolved = resolve?.(fn);
    return resolved ? formatRgb(resolved[0], resolved[1], resolved[2], resolved[3]) : fn;
  });
}

/** Resolver that paints the colour on a 1×1 canvas and reads the pixel back in sRGB. */
export function smzCreateCanvasColorResolver(doc: Document): SmzColorResolver {
  const cache = new Map<string, [number, number, number, number] | null>();
  let context: CanvasRenderingContext2D | null | undefined;

  return (color: string) => {
    if (cache.has(color)) {
      return cache.get(color) ?? null;
    }

    let result: [number, number, number, number] | null = null;
    try {
      // An invalid colour would leave the previous fillStyle in place and return a wrong pixel.
      if (doc.defaultView?.CSS?.supports('color', color) !== true) {
        cache.set(color, null);
        return null;
      }
      if (context === undefined) {
        const canvas = doc.createElement('canvas');
        canvas.width = 1;
        canvas.height = 1;
        context = canvas.getContext('2d', { willReadFrequently: true });
      }
      if (context) {
        context.clearRect(0, 0, 1, 1);
        context.fillStyle = color;
        context.fillRect(0, 0, 1, 1);
        const [r, g, b, a] = Array.from(context.getImageData(0, 0, 1, 1).data);
        result = [r, g, b, a / 255];
      }
    }
    catch {
      result = null;
    }

    cache.set(color, result);
    return result;
  };
}

/**
 * Rewrites the colours of `root`, its descendants, and the `<html>` and `<body>` of its document into values
 * html2canvas 1.x parses. Meant for the cloned document html2canvas hands to `onclone`.
 */
export function smzNormalizeColorsForHtml2Canvas(root: Element, resolve?: SmzColorResolver): void {
  const doc = root.ownerDocument;
  const view = doc?.defaultView;
  if (!doc || !view) {
    return;
  }

  const resolver = resolve ?? smzCreateCanvasColorResolver(doc);
  const elements = new Set<Element>([root, ...Array.from(root.querySelectorAll('*'))]);
  if (doc.documentElement) {
    elements.add(doc.documentElement);
  }
  if (doc.body) {
    elements.add(doc.body);
  }

  // Read every computed value first and write afterwards: interleaving would force a style recalculation per element.
  const writes: { style: CSSStyleDeclaration; property: string; value: string }[] = [];

  elements.forEach((element) => {
    const style = (element as HTMLElement | SVGElement).style;
    if (!style) {
      return;
    }

    const computed = view.getComputedStyle(element);
    SMZ_HTML2CANVAS_COLOR_PROPERTIES.forEach((property) => {
      const value = computed.getPropertyValue(property);
      if (!value) {
        return;
      }
      const converted = smzToHtml2CanvasColors(value, resolver);
      if (converted !== value) {
        writes.push({ style, property, value: converted });
      }
    });
  });

  writes.forEach(({ style, property, value }) => style.setProperty(property, value, 'important'));
}

/** Classes on `<html>` that switch the theme to dark, read from the kit's dark root selectors (`:root.app-dark`, `:root.dark`). */
const DARK_ROOT_CLASSES: readonly string[] = SMZ_DARK_ROOT_SELECTORS
  .map((selector) => /^:root\.([\w-]+)$/.exec(selector)?.[1])
  .filter((name): name is string => name != null);

/**
 * Puts a cloned document in light mode: removes the dark classes from `<html>`, marks `data-smz-mode="light"` and
 * `color-scheme: light`. A document is paper, so the PDF has the light colours whatever the app mode is. Only the clone
 * changes. Scopes with their own `smzThemeMode` keep their mode.
 */
export function smzForceLightModeForExport(doc: Document): void {
  const root = doc.documentElement;
  if (!root) {
    return;
  }
  DARK_ROOT_CLASSES.forEach((name) => root.classList.remove(name));
  root.setAttribute('data-smz-mode', 'light');
  root.style.setProperty('color-scheme', 'light');
}

/**
 * html2canvas `onclone` that puts the clone in light mode, normalizes its colours, then runs the `onclone` the app
 * passed, if any.
 */
export function smzWithHtml2CanvasColorFix(
  previous?: unknown,
): (clonedDocument: Document, clonedElement: HTMLElement) => unknown {
  return (clonedDocument: Document, clonedElement: HTMLElement) => {
    smzForceLightModeForExport(clonedDocument);
    smzNormalizeColorsForHtml2Canvas(clonedElement ?? clonedDocument.body);
    return typeof previous === 'function'
      ? (previous as (clonedDocument: Document, clonedElement: HTMLElement) => unknown)(clonedDocument, clonedElement)
      : undefined;
  };
}
