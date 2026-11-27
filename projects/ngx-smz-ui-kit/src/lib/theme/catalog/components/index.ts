import { SmzTokenGroup } from '../token.models';
import { AUTO_COMPLETE_TOKENS } from './auto-complete';
import { BUTTON_TOKENS } from './button';
import { CHECKBOX_TOKENS } from './checkbox';
import { COLOR_PICKER_TOKENS } from './color-picker';
import { DATE_PICKER_TOKENS } from './date-picker';
import { DIALOG_TOKENS } from './dialog';
import { DRAWER_TOKENS } from './drawer';
import { FILE_UPLOAD_TOKENS } from './file-upload';
import { FLOAT_LABEL_TOKENS } from './float-label';
import { ICON_FIELD_TOKENS } from './icon-field';
import { INPUT_TOKENS } from './input';
import { INPUT_MASK_TOKENS } from './input-mask';
import { INPUT_NUMBER_TOKENS } from './input-number';
import { LISTBOX_TOKENS } from './listbox';
import { MENU_TOKENS } from './menu';
import { MULTI_SELECT_TOKENS } from './multi-select';
import { PASSWORD_TOKENS } from './password';
import { PICK_LIST_TOKENS } from './pick-list';
import { POPOVER_TOKENS } from './popover';
import { RADIO_BUTTON_TOKENS } from './radio-button';
import { SELECT_TOKENS } from './select';
import { SELECT_BUTTON_TOKENS } from './select-button';
import { TOAST_TOKENS } from './toast';
import { TOGGLE_SWITCH_TOKENS } from './toggle-switch';
import { TOOLTIP_TOKENS } from './tooltip';
import { TREE_SELECT_TOKENS } from './tree-select';

/**
 * Camada de componente: cada parte e estado de cada componente, um arquivo por componente neste diretório.
 * O padrão de todo token daqui é uma referência a um token semântico ou um literal sem variação por modo.
 * A chave é o id do componente na galeria de referência (`select-button` -> `selectButton`).
 */
export const SMZ_COMPONENT_TOKENS = {
  autoComplete: AUTO_COMPLETE_TOKENS,
  button: BUTTON_TOKENS,
  checkbox: CHECKBOX_TOKENS,
  colorPicker: COLOR_PICKER_TOKENS,
  datePicker: DATE_PICKER_TOKENS,
  dialog: DIALOG_TOKENS,
  drawer: DRAWER_TOKENS,
  fileUpload: FILE_UPLOAD_TOKENS,
  floatLabel: FLOAT_LABEL_TOKENS,
  iconField: ICON_FIELD_TOKENS,
  input: INPUT_TOKENS,
  inputMask: INPUT_MASK_TOKENS,
  inputNumber: INPUT_NUMBER_TOKENS,
  listbox: LISTBOX_TOKENS,
  menu: MENU_TOKENS,
  multiSelect: MULTI_SELECT_TOKENS,
  password: PASSWORD_TOKENS,
  pickList: PICK_LIST_TOKENS,
  popover: POPOVER_TOKENS,
  radioButton: RADIO_BUTTON_TOKENS,
  select: SELECT_TOKENS,
  selectButton: SELECT_BUTTON_TOKENS,
  toast: TOAST_TOKENS,
  toggleSwitch: TOGGLE_SWITCH_TOKENS,
  tooltip: TOOLTIP_TOKENS,
  treeSelect: TREE_SELECT_TOKENS,
} satisfies SmzTokenGroup;
