/* eslint-disable @typescript-eslint/no-unsafe-assignment -- deep merge of generic objects */
/* eslint-disable @typescript-eslint/no-unsafe-member-access -- dynamic keys */
/* eslint-disable @typescript-eslint/no-unsafe-return -- recursive merge */
export function isObjectHelper(item: unknown): item is Record<string, unknown> {
  return item != null && typeof item === 'object' && !Array.isArray(item);
}

export function mergeDeep(target: Record<string, unknown>, ...sources: Record<string, unknown>[]): Record<string, unknown> {
  if (sources.length === 0) {
    return target;
  }
  const source = sources.shift();
  if (source == null) {
    return mergeDeep(target, ...sources);
  }

  if (isObjectHelper(target) && isObjectHelper(source)) {
    for (const key of Object.keys(source)) {
      const sourceVal = source[key];
      if (isObjectHelper(sourceVal)) {
        if (!isObjectHelper(target[key])) {
          target[key] = {};
        }
        mergeDeep(target[key] as Record<string, unknown>, sourceVal);
      }
      else {
        target[key] = sourceVal;
      }
    }
  }

  return mergeDeep(target, ...sources);
}

export function mergeClone(target: unknown, ...sources: unknown[]): Record<string, unknown> {
  const safeTarget = target != null ? target : {};
  const parsedTarget = JSON.parse(JSON.stringify(safeTarget)) as Record<string, unknown>;
  const parsedSources = sources.map((source: unknown) => {
    const safeSource = source != null ? source : {};
    return JSON.parse(JSON.stringify(safeSource)) as Record<string, unknown>;
  });
  return mergeDeep(parsedTarget, ...parsedSources);
}

export function clone<T>(target: T): T {
  return JSON.parse(JSON.stringify(target)) as T;
}