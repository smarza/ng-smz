import { SmzBreakpoints, SmzResponsive, SmzTemplate } from '../models/templates';

/** Classes de layout de um template responsivo. Funcao pura (sem Angular) para ser testavel em vitest. */
export function SetTemplateClasses(template: SmzTemplate, properties: string[]): string {
  let response = '';

  if (template == null) {
    return response;
  }

  const tagKeys = Object.keys(template) as (keyof SmzTemplate)[];

  for (const tag of tagKeys) {
    const tagConfig = template[tag] as SmzResponsive | undefined;
    if (tagConfig == null) {
      continue;
    }

    const tagsMap = SmzBreakpoints.Tags as Record<string, string>;
    const prefix = `${tagsMap[tag]}col-`;

    for (const property of properties) {
      const propValue = (tagConfig as Record<string, string>)[property];
      if (propValue != null) {
        const replacePositions = SmzBreakpoints.ReplacePositions as Record<string, number>;
        const position = replacePositions[property];
        const value = String(propValue);
        const columns = value.slice(position, value.length);
        const responsivePrimeTag = SmzBreakpoints.ResponsivePrimeTag as Record<string, { emptyTag: string; withTag: string }>;
        const primeTag = responsivePrimeTag[property];
        const responsiveTag = prefix.length === 0 ? primeTag.emptyTag : primeTag.withTag;
        response += ` ${responsiveTag}${prefix}${columns}`;
      }
    }
  }

  return response;
}