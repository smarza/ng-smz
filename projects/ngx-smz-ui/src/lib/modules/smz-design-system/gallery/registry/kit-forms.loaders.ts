import { SmzGalleryLoader } from './gallery-loader';

export const KIT_FORMS_LOADERS: Record<string, SmzGalleryLoader> = {
  input: () => import('../entries/kit/input.entry').then((m) => m.InputGalleryEntryComponent),
  'input-mask': () => import('../entries/kit/input-mask.entry').then((m) => m.InputMaskGalleryEntryComponent),
  'input-number': () => import('../entries/kit/input-number.entry').then((m) => m.InputNumberGalleryEntryComponent),
  password: () => import('../entries/kit/password.entry').then((m) => m.PasswordGalleryEntryComponent),
  'float-label': () => import('../entries/kit/float-label.entry').then((m) => m.FloatLabelGalleryEntryComponent),
  'icon-field': () => import('../entries/kit/icon-field.entry').then((m) => m.IconFieldGalleryEntryComponent),
  checkbox: () => import('../entries/kit/checkbox.entry').then((m) => m.CheckboxGalleryEntryComponent),
  'radio-button': () => import('../entries/kit/radio-button.entry').then((m) => m.RadioButtonGalleryEntryComponent),
  'toggle-switch': () => import('../entries/kit/toggle-switch.entry').then((m) => m.ToggleSwitchGalleryEntryComponent),
  'select-button': () => import('../entries/kit/select-button.entry').then((m) => m.SelectButtonGalleryEntryComponent),
  'color-picker': () => import('../entries/kit/color-picker.entry').then((m) => m.ColorPickerGalleryEntryComponent),
  'file-upload': () => import('../entries/kit/file-upload.entry').then((m) => m.FileUploadGalleryEntryComponent),
};
