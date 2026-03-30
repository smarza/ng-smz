/**
 * Declarative **Dialog** / **Modal** (`smz-dialogs` alignment): preset ids mirror `SmzPresets` in
 * `@ngx-smz/core` (`projects/ngx-smz-ui/src/lib/modules/smz-dialogs/models/smz-presets.ts`) for
 * **authoring** and `props.presetId` validation — **not** `SmzDialogsService.open()` (imperative API).
 */
export const SMZ_JSON_DIALOG_PRESET_IDS = [
  'Message',
  'CustomMessage',
  'SimpleCrud',
  'SaveForm',
  'FlatCrud',
  'Confirmation',
  'CriticalConfirmation',
  'Html',
] as const;

export type SmzJsonDialogPresetId = (typeof SMZ_JSON_DIALOG_PRESET_IDS)[number];

export function isSmzJsonDialogPresetId(value: string): value is SmzJsonDialogPresetId {
  return (SMZ_JSON_DIALOG_PRESET_IDS as readonly string[]).includes(value);
}

/**
 * Rough width hints for PrimeNG `p-dialog` so `presetId` affects layout similarly to SMZ dialog templates.
 */
export function resolveSmzJsonDialogWidthRem(presetId: string | undefined): string | undefined {
  if (presetId === undefined) {
    return undefined;
  }

  switch (presetId) {
  case 'Message':
  case 'CustomMessage':
  case 'Confirmation':
  case 'CriticalConfirmation': {
    return '28rem';
  }

  case 'SimpleCrud':
  case 'SaveForm':
  case 'FlatCrud': {
    return '40rem';
  }

  case 'Html': {
    return 'min(48rem, 92vw)';
  }

  default: {
    return undefined;
  }
  }
}
