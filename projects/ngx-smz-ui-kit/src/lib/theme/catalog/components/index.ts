import { SmzTokenGroup } from '../token.models';
import { ACCESS_TOKENS } from './access';
import { ACCORDION_TOKENS } from './accordion';
import { AUTO_COMPLETE_TOKENS } from './auto-complete';
import { BADGE_TOKENS } from './badge';
import { BLOCK_UI_TOKENS } from './block-ui';
import { BUTTON_TOKENS } from './button';
import { CARD_TOKENS } from './card';
import { CARD_LIST_TOKENS } from './card-list';
import { CHART_TOKENS } from './chart';
import { CHECKBOX_TOKENS } from './checkbox';
import { COLOR_PICKER_TOKENS } from './color-picker';
import { COMMENTS_TOKENS } from './comments';
import { CONFIGURATOR_TOKENS } from './configurator';
import { DATA_VIEW_TOKENS } from './data-view';
import { DATE_PICKER_TOKENS } from './date-picker';
import { DIALOG_TOKENS } from './dialog';
import { DIVIDER_TOKENS } from './divider';
import { DOCK_TOKENS } from './dock';
import { DOCUMENT_TOKENS } from './document';
import { DRAWER_TOKENS } from './drawer';
import { DYNAMIC_DIALOG_TOKENS } from './dynamic-dialog';
import { EASY_TABLE_TOKENS } from './easy-table';
import { EVENT_TIMELINE_TOKENS } from './event-timeline';
import { EXPORT_DIALOG_TOKENS } from './export-dialog';
import { FAQS_TOKENS } from './faqs';
import { FILE_UPLOAD_TOKENS } from './file-upload';
import { FLOAT_LABEL_TOKENS } from './float-label';
import { FORM_TOKENS } from './form';
import { GAUGE_TOKENS } from './gauge';
import { ICON_FIELD_TOKENS } from './icon-field';
import { INFO_DATE_TOKENS } from './info-date';
import { INPUT_TOKENS } from './input';
import { INPUT_MASK_TOKENS } from './input-mask';
import { INPUT_NUMBER_TOKENS } from './input-number';
import { LAYOUT_TOKENS } from './layout';
import { LAYOUT_ERRORS_TOKENS } from './layout-errors';
import { LISTBOX_TOKENS } from './listbox';
import { LOGIN_TOKENS } from './login';
import { MENU_TOKENS } from './menu';
import { MESSAGE_TOKENS } from './message';
import { MESSAGES_TOKENS } from './messages';
import { MULTI_SELECT_TOKENS } from './multi-select';
import { NOTIFICATIONS_TOKENS } from './notifications';
import { PAGINATOR_TOKENS } from './paginator';
import { PANEL_TOKENS } from './panel';
import { PASSWORD_TOKENS } from './password';
import { PICK_LIST_TOKENS } from './pick-list';
import { POPOVER_TOKENS } from './popover';
import { PROGRESS_BAR_TOKENS } from './progress-bar';
import { PROGRESS_SPINNER_TOKENS } from './progress-spinner';
import { RADIO_BUTTON_TOKENS } from './radio-button';
import { SELECT_TOKENS } from './select';
import { SELECT_BUTTON_TOKENS } from './select-button';
import { SKELETON_TOKENS } from './skeleton';
import { SPLITTER_TOKENS } from './splitter';
import { SVG_TOKENS } from './svg';
import { TABLE_TOKENS } from './table';
import { TABS_TOKENS } from './tabs';
import { TAG_TOKENS } from './tag';
import { THEME_EDITOR_TOKENS } from './theme-editor';
import { THEME_EDITOR_AUTHORING_TOKENS } from './theme-editor-authoring';
import { THEME_EDITOR_PREVIEW_TOKENS } from './theme-editor-preview';
import { THEME_EDITOR_WORKFLOW_TOKENS } from './theme-editor-workflow';
import { TIMELINE_TOKENS } from './timeline';
import { TOAST_TOKENS } from './toast';
import { TOGGLE_SWITCH_TOKENS } from './toggle-switch';
import { TOOLBAR_TOKENS } from './toolbar';
import { TOOLTIP_TOKENS } from './tooltip';
import { TREE_TOKENS } from './tree';
import { TREE_SELECT_TOKENS } from './tree-select';
import { TREE_TABLE_TOKENS } from './tree-table';
import { TREE_WITH_DETAILS_TOKENS } from './tree-with-details';

/**
 * Camada de componente: cada parte e estado de cada componente, um arquivo por componente neste diretório.
 * O padrão de todo token daqui é uma referência a um token semântico ou um literal sem variação por modo.
 * A chave é o id do componente na galeria de referência (`select-button` -> `selectButton`).
 */
export const SMZ_COMPONENT_TOKENS = {
  access: ACCESS_TOKENS,
  accordion: ACCORDION_TOKENS,
  autoComplete: AUTO_COMPLETE_TOKENS,
  badge: BADGE_TOKENS,
  blockUi: BLOCK_UI_TOKENS,
  button: BUTTON_TOKENS,
  card: CARD_TOKENS,
  cardList: CARD_LIST_TOKENS,
  chart: CHART_TOKENS,
  checkbox: CHECKBOX_TOKENS,
  colorPicker: COLOR_PICKER_TOKENS,
  comments: COMMENTS_TOKENS,
  configurator: CONFIGURATOR_TOKENS,
  dataView: DATA_VIEW_TOKENS,
  datePicker: DATE_PICKER_TOKENS,
  dialog: DIALOG_TOKENS,
  divider: DIVIDER_TOKENS,
  dock: DOCK_TOKENS,
  document: DOCUMENT_TOKENS,
  drawer: DRAWER_TOKENS,
  dynamicDialog: DYNAMIC_DIALOG_TOKENS,
  easyTable: EASY_TABLE_TOKENS,
  eventTimeline: EVENT_TIMELINE_TOKENS,
  exportDialog: EXPORT_DIALOG_TOKENS,
  faqs: FAQS_TOKENS,
  fileUpload: FILE_UPLOAD_TOKENS,
  floatLabel: FLOAT_LABEL_TOKENS,
  form: FORM_TOKENS,
  gauge: GAUGE_TOKENS,
  iconField: ICON_FIELD_TOKENS,
  infoDate: INFO_DATE_TOKENS,
  input: INPUT_TOKENS,
  inputMask: INPUT_MASK_TOKENS,
  inputNumber: INPUT_NUMBER_TOKENS,
  layout: LAYOUT_TOKENS,
  layoutErrors: LAYOUT_ERRORS_TOKENS,
  listbox: LISTBOX_TOKENS,
  login: LOGIN_TOKENS,
  menu: MENU_TOKENS,
  message: MESSAGE_TOKENS,
  messages: MESSAGES_TOKENS,
  multiSelect: MULTI_SELECT_TOKENS,
  notifications: NOTIFICATIONS_TOKENS,
  paginator: PAGINATOR_TOKENS,
  panel: PANEL_TOKENS,
  password: PASSWORD_TOKENS,
  pickList: PICK_LIST_TOKENS,
  popover: POPOVER_TOKENS,
  progressBar: PROGRESS_BAR_TOKENS,
  progressSpinner: PROGRESS_SPINNER_TOKENS,
  radioButton: RADIO_BUTTON_TOKENS,
  select: SELECT_TOKENS,
  selectButton: SELECT_BUTTON_TOKENS,
  skeleton: SKELETON_TOKENS,
  splitter: SPLITTER_TOKENS,
  svg: SVG_TOKENS,
  table: TABLE_TOKENS,
  tabs: TABS_TOKENS,
  tag: TAG_TOKENS,
  // One group in four files, so each area of the editor grows in its own file.
  themeEditor: { ...THEME_EDITOR_TOKENS, ...THEME_EDITOR_AUTHORING_TOKENS, ...THEME_EDITOR_PREVIEW_TOKENS, ...THEME_EDITOR_WORKFLOW_TOKENS },
  timeline: TIMELINE_TOKENS,
  toast: TOAST_TOKENS,
  toggleSwitch: TOGGLE_SWITCH_TOKENS,
  toolbar: TOOLBAR_TOKENS,
  tooltip: TOOLTIP_TOKENS,
  tree: TREE_TOKENS,
  treeSelect: TREE_SELECT_TOKENS,
  treeTable: TREE_TABLE_TOKENS,
  treeWithDetails: TREE_WITH_DETAILS_TOKENS,
} satisfies SmzTokenGroup;
