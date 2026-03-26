import type { SmzNode } from '../types/json-render-spec.types';
import { buildSmzFormFromFormSubtree, createFormGroupFromFormSubtree } from '../forms/form-factory';

export interface CollectedFormModels {
  readonly smzFormByFormId: ReadonlyMap<string, ReturnType<typeof buildSmzFormFromFormSubtree>>;
  readonly reactiveFormByFormId: ReadonlyMap<string, ReturnType<typeof createFormGroupFromFormSubtree>>;
}

function readFormId(node: SmzNode): string | undefined {
  const raw = node.props?.['formId'];

  if (typeof raw !== 'string' || raw === '') {
    return undefined;
  }

  return raw;
}

function collectFormsDepthFirst(node: SmzNode, smz: Map<string, ReturnType<typeof buildSmzFormFromFormSubtree>>, reactive: Map<string, ReturnType<typeof createFormGroupFromFormSubtree>>): void {
  if (node.type === 'smz.form') {
    const formId = readFormId(node);

    if (formId !== undefined) {
      smz.set(formId, buildSmzFormFromFormSubtree(node));
      reactive.set(formId, createFormGroupFromFormSubtree(node));
    }
  }

  for (const child of node.children ?? []) {
    collectFormsDepthFirst(child, smz, reactive);
  }
}

/**
 * Walks a validated spec tree and builds SMZ + reactive form models for every `smz.form` node.
 */
export function collectFormModelsFromSpecRoot(root: SmzNode): CollectedFormModels {
  const smzFormByFormId = new Map<string, ReturnType<typeof buildSmzFormFromFormSubtree>>();
  const reactiveFormByFormId = new Map<string, ReturnType<typeof createFormGroupFromFormSubtree>>();

  collectFormsDepthFirst(root, smzFormByFormId, reactiveFormByFormId);

  return { smzFormByFormId, reactiveFormByFormId };
}
