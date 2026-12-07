import { SmzGalleryManifestEntry } from './gallery-manifest.models';

export const KIT_FORMS_MANIFEST: SmzGalleryManifestEntry[] = [
  { id: 'input', label: 'Input', group: 'kit' },
  { id: 'input-mask', label: 'Input Mask', group: 'kit' },
  { id: 'input-number', label: 'Input Number', group: 'kit' },
  { id: 'password', label: 'Password', group: 'kit' },
  { id: 'float-label', label: 'Float Label', group: 'kit', scenes: ['selects'] },
  { id: 'icon-field', label: 'Icon Field', group: 'kit' },
  { id: 'checkbox', label: 'Checkbox', group: 'kit', scenes: ['invalid'] },
  { id: 'radio-button', label: 'Radio Button', group: 'kit', scenes: ['invalid'] },
  { id: 'toggle-switch', label: 'Toggle Switch', group: 'kit', scenes: ['invalid'] },
  { id: 'select-button', label: 'Select Button', group: 'kit', scenes: ['item-template'] },
  { id: 'color-picker', label: 'Color Picker', group: 'kit' },
  { id: 'file-upload', label: 'File Upload', group: 'kit', scenes: ['dragging'] },
];
