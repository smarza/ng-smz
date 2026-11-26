// ARQUIVO GERADO: nao edite. Fonte: src/lib/theme/catalog (rode `npm run build:design-tokens`).
// Entradas do theme.extend do Tailwind para os tokens do Design System; lido por tailwind.preset.js.
module.exports = {
  "colors": {
    "ui-primary": "color-mix(in srgb, var(--smz-primary) calc(<alpha-value> * 100%), transparent)",
    "ui-primary-hover": "color-mix(in srgb, var(--smz-primary-hover) calc(<alpha-value> * 100%), transparent)",
    "ui-primary-active": "color-mix(in srgb, var(--smz-primary-active) calc(<alpha-value> * 100%), transparent)",
    "ui-on-primary": "color-mix(in srgb, var(--smz-on-primary) calc(<alpha-value> * 100%), transparent)",
    "ui-danger": "color-mix(in srgb, var(--smz-danger) calc(<alpha-value> * 100%), transparent)",
    "ui-danger-hover": "color-mix(in srgb, var(--smz-danger-hover) calc(<alpha-value> * 100%), transparent)",
    "ui-danger-active": "color-mix(in srgb, var(--smz-danger-active) calc(<alpha-value> * 100%), transparent)",
    "ui-on-danger": "color-mix(in srgb, var(--smz-on-danger) calc(<alpha-value> * 100%), transparent)",
    "ui-success": "color-mix(in srgb, var(--smz-success) calc(<alpha-value> * 100%), transparent)",
    "ui-success-hover": "color-mix(in srgb, var(--smz-success-hover) calc(<alpha-value> * 100%), transparent)",
    "ui-success-active": "color-mix(in srgb, var(--smz-success-active) calc(<alpha-value> * 100%), transparent)",
    "ui-on-success": "color-mix(in srgb, var(--smz-on-success) calc(<alpha-value> * 100%), transparent)",
    "ui-warning": "color-mix(in srgb, var(--smz-warning) calc(<alpha-value> * 100%), transparent)",
    "ui-warning-hover": "color-mix(in srgb, var(--smz-warning-hover) calc(<alpha-value> * 100%), transparent)",
    "ui-warning-active": "color-mix(in srgb, var(--smz-warning-active) calc(<alpha-value> * 100%), transparent)",
    "ui-on-warning": "color-mix(in srgb, var(--smz-on-warning) calc(<alpha-value> * 100%), transparent)",
    "ui-surface-0": "color-mix(in srgb, var(--smz-surface-0) calc(<alpha-value> * 100%), transparent)",
    "ui-surface-1": "color-mix(in srgb, var(--smz-surface-1) calc(<alpha-value> * 100%), transparent)",
    "ui-surface-2": "color-mix(in srgb, var(--smz-surface-2) calc(<alpha-value> * 100%), transparent)",
    "ui-surface-3": "color-mix(in srgb, var(--smz-surface-3) calc(<alpha-value> * 100%), transparent)",
    "ui-fg": "color-mix(in srgb, var(--smz-fg) calc(<alpha-value> * 100%), transparent)",
    "ui-fg-muted": "color-mix(in srgb, var(--smz-fg-muted) calc(<alpha-value> * 100%), transparent)",
    "ui-fg-subtle": "color-mix(in srgb, var(--smz-fg-subtle) calc(<alpha-value> * 100%), transparent)",
    "ui-line": "color-mix(in srgb, var(--smz-line) calc(<alpha-value> * 100%), transparent)",
    "ui-line-strong": "color-mix(in srgb, var(--smz-line-strong) calc(<alpha-value> * 100%), transparent)",
    "ui-focus": "color-mix(in srgb, var(--smz-focus) calc(<alpha-value> * 100%), transparent)"
  },
  "fontFamily": {
    "ui": "var(--smz-font-sans)",
    "ui-mono": "var(--smz-font-mono)"
  },
  "height": {
    "control-sm": "var(--smz-control-h-sm)",
    "control": "var(--smz-control-h)",
    "control-lg": "var(--smz-control-h-lg)",
    "ui-button-sm": "var(--smz-button-sm-height, var(--smz-control-h-sm))",
    "ui-button-md": "var(--smz-button-md-height, var(--smz-control-h))",
    "ui-button-lg": "var(--smz-button-lg-height, var(--smz-control-h-lg))"
  },
  "minHeight": {
    "control-sm": "var(--smz-control-h-sm)",
    "control": "var(--smz-control-h)",
    "control-lg": "var(--smz-control-h-lg)",
    "ui-button-sm": "var(--smz-button-sm-height, var(--smz-control-h-sm))",
    "ui-button-md": "var(--smz-button-md-height, var(--smz-control-h))",
    "ui-button-lg": "var(--smz-button-lg-height, var(--smz-control-h-lg))"
  },
  "padding": {
    "control-x-sm": "var(--smz-control-px-sm)",
    "control-x": "var(--smz-control-px)",
    "control-x-lg": "var(--smz-control-px-lg)",
    "input-x-sm": "var(--smz-input-px-sm)",
    "input-x": "var(--smz-input-px)",
    "ui-button-sm-x": "var(--smz-button-sm-padding-x, var(--smz-control-px-sm))",
    "ui-button-md-x": "var(--smz-button-md-padding-x, var(--smz-control-px))",
    "ui-button-lg-x": "var(--smz-button-lg-padding-x, var(--smz-control-px-lg))"
  },
  "borderRadius": {
    "control": "var(--smz-radius-control)",
    "border": "var(--smz-radius-control)",
    "card": "var(--smz-radius-card)",
    "overlay": "var(--smz-radius-overlay)",
    "pill": "var(--smz-radius-pill)",
    "ui-button": "var(--smz-button-radius, var(--smz-radius-control))",
    "ui-button-rounded": "var(--smz-button-rounded-radius, var(--smz-radius-pill))"
  },
  "opacity": {
    "ui-disabled": "var(--smz-opacity-disabled)",
    "ui-button-disabled": "var(--smz-button-disabled-opacity, var(--smz-opacity-disabled))",
    "ui-button-loading": "var(--smz-button-loading-opacity, 0.75)",
    "ui-button-spinner-track": "var(--smz-button-spinner-track-opacity, 0.25)"
  },
  "boxShadow": {
    "card": "var(--smz-shadow-card)",
    "overlay": "var(--smz-shadow-overlay)"
  },
  "transitionDuration": {
    "ui": "var(--smz-duration)",
    "ui-button": "var(--smz-button-duration, var(--smz-duration))"
  },
  "gap": {
    "ui-button": "var(--smz-button-gap, 0.5rem)"
  },
  "fontWeight": {
    "ui-button": "var(--smz-button-font-weight, 500)"
  },
  "ringColor": {
    "ui-button-focus": "color-mix(in srgb, var(--smz-button-focus-ring-color, var(--smz-focus)) calc(<alpha-value> * 100%), transparent)"
  },
  "fontSize": {
    "ui-button-sm-size": [
      "var(--smz-button-sm-font-size, var(--smz-text-sm))",
      "var(--smz-leading)"
    ],
    "ui-button-md-size": [
      "var(--smz-button-md-font-size, var(--smz-text-md))",
      "var(--smz-leading)"
    ],
    "ui-button-lg-size": [
      "var(--smz-button-lg-font-size, var(--smz-text-lg))",
      "var(--smz-leading)"
    ]
  },
  "width": {
    "ui-button-sm-icon-only": "var(--smz-button-sm-icon-only-width, var(--smz-control-h-sm))",
    "ui-button-md-icon-only": "var(--smz-button-md-icon-only-width, var(--smz-control-h))",
    "ui-button-lg-icon-only": "var(--smz-button-lg-icon-only-width, var(--smz-control-h-lg))"
  },
  "minWidth": {
    "ui-button-sm-icon-only": "var(--smz-button-sm-icon-only-width, var(--smz-control-h-sm))",
    "ui-button-md-icon-only": "var(--smz-button-md-icon-only-width, var(--smz-control-h))",
    "ui-button-lg-icon-only": "var(--smz-button-lg-icon-only-width, var(--smz-control-h-lg))"
  },
  "backgroundColor": {
    "ui-button-solid-primary": "color-mix(in srgb, var(--smz-button-solid-primary-background, var(--smz-primary)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-primary-hover": "color-mix(in srgb, var(--smz-button-solid-primary-hover-background, var(--smz-primary-hover)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-primary-active": "color-mix(in srgb, var(--smz-button-solid-primary-active-background, var(--smz-primary-active)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-secondary": "color-mix(in srgb, var(--smz-button-solid-secondary-background, var(--smz-surface-3)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-secondary-hover": "color-mix(in srgb, var(--smz-button-solid-secondary-hover-background, var(--smz-line)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-secondary-active": "color-mix(in srgb, var(--smz-button-solid-secondary-active-background, var(--smz-line-strong)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-danger": "color-mix(in srgb, var(--smz-button-solid-danger-background, var(--smz-danger)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-danger-hover": "color-mix(in srgb, var(--smz-button-solid-danger-hover-background, var(--smz-danger-hover)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-danger-active": "color-mix(in srgb, var(--smz-button-solid-danger-active-background, var(--smz-danger-active)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-success": "color-mix(in srgb, var(--smz-button-solid-success-background, var(--smz-success)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-success-hover": "color-mix(in srgb, var(--smz-button-solid-success-hover-background, var(--smz-success-hover)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-success-active": "color-mix(in srgb, var(--smz-button-solid-success-active-background, var(--smz-success-active)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-warning": "color-mix(in srgb, var(--smz-button-solid-warning-background, var(--smz-warning)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-warning-hover": "color-mix(in srgb, var(--smz-button-solid-warning-hover-background, var(--smz-warning-hover)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-warning-active": "color-mix(in srgb, var(--smz-button-solid-warning-active-background, var(--smz-warning-active)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-outlined-primary-hover": "color-mix(in srgb, var(--smz-button-outlined-primary-hover-background, color-mix(in srgb, var(--smz-primary) 10%, transparent)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-outlined-secondary-hover": "color-mix(in srgb, var(--smz-button-outlined-secondary-hover-background, var(--smz-surface-3)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-outlined-danger-hover": "color-mix(in srgb, var(--smz-button-outlined-danger-hover-background, color-mix(in srgb, var(--smz-danger) 10%, transparent)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-outlined-success-hover": "color-mix(in srgb, var(--smz-button-outlined-success-hover-background, color-mix(in srgb, var(--smz-success) 10%, transparent)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-outlined-warning-hover": "color-mix(in srgb, var(--smz-button-outlined-warning-hover-background, color-mix(in srgb, var(--smz-warning) 10%, transparent)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-text-primary-hover": "color-mix(in srgb, var(--smz-button-text-primary-hover-background, color-mix(in srgb, var(--smz-primary) 10%, transparent)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-text-secondary-hover": "color-mix(in srgb, var(--smz-button-text-secondary-hover-background, var(--smz-surface-3)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-text-danger-hover": "color-mix(in srgb, var(--smz-button-text-danger-hover-background, color-mix(in srgb, var(--smz-danger) 10%, transparent)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-text-success-hover": "color-mix(in srgb, var(--smz-button-text-success-hover-background, color-mix(in srgb, var(--smz-success) 10%, transparent)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-text-warning-hover": "color-mix(in srgb, var(--smz-button-text-warning-hover-background, color-mix(in srgb, var(--smz-warning) 10%, transparent)) calc(<alpha-value> * 100%), transparent)"
  },
  "textColor": {
    "ui-button-solid-primary": "color-mix(in srgb, var(--smz-button-solid-primary-color, var(--smz-on-primary)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-secondary": "color-mix(in srgb, var(--smz-button-solid-secondary-color, var(--smz-fg)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-danger": "color-mix(in srgb, var(--smz-button-solid-danger-color, var(--smz-on-danger)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-success": "color-mix(in srgb, var(--smz-button-solid-success-color, var(--smz-on-success)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-warning": "color-mix(in srgb, var(--smz-button-solid-warning-color, var(--smz-on-warning)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-outlined-primary": "color-mix(in srgb, var(--smz-button-outlined-primary-color, var(--smz-primary)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-outlined-secondary": "color-mix(in srgb, var(--smz-button-outlined-secondary-color, var(--smz-fg)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-outlined-danger": "color-mix(in srgb, var(--smz-button-outlined-danger-color, var(--smz-danger)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-outlined-success": "color-mix(in srgb, var(--smz-button-outlined-success-color, var(--smz-success)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-outlined-warning": "color-mix(in srgb, var(--smz-button-outlined-warning-color, var(--smz-warning)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-text-primary": "color-mix(in srgb, var(--smz-button-text-primary-color, var(--smz-primary)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-text-secondary": "color-mix(in srgb, var(--smz-button-text-secondary-color, var(--smz-fg)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-text-danger": "color-mix(in srgb, var(--smz-button-text-danger-color, var(--smz-danger)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-text-success": "color-mix(in srgb, var(--smz-button-text-success-color, var(--smz-success)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-text-warning": "color-mix(in srgb, var(--smz-button-text-warning-color, var(--smz-warning)) calc(<alpha-value> * 100%), transparent)"
  },
  "borderColor": {
    "ui-button-solid-primary": "color-mix(in srgb, var(--smz-button-solid-primary-border-color, transparent) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-secondary": "color-mix(in srgb, var(--smz-button-solid-secondary-border-color, transparent) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-danger": "color-mix(in srgb, var(--smz-button-solid-danger-border-color, transparent) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-success": "color-mix(in srgb, var(--smz-button-solid-success-border-color, transparent) calc(<alpha-value> * 100%), transparent)",
    "ui-button-solid-warning": "color-mix(in srgb, var(--smz-button-solid-warning-border-color, transparent) calc(<alpha-value> * 100%), transparent)",
    "ui-button-outlined-primary": "color-mix(in srgb, var(--smz-button-outlined-primary-border-color, var(--smz-primary)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-outlined-secondary": "color-mix(in srgb, var(--smz-button-outlined-secondary-border-color, var(--smz-line-strong)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-outlined-danger": "color-mix(in srgb, var(--smz-button-outlined-danger-border-color, var(--smz-danger)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-outlined-success": "color-mix(in srgb, var(--smz-button-outlined-success-border-color, var(--smz-success)) calc(<alpha-value> * 100%), transparent)",
    "ui-button-outlined-warning": "color-mix(in srgb, var(--smz-button-outlined-warning-border-color, var(--smz-warning)) calc(<alpha-value> * 100%), transparent)"
  }
};
