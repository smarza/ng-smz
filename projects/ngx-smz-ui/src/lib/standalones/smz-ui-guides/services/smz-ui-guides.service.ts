/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Injectable } from '@angular/core';
import { SmzUiGuidesState } from '../models/smz-ui-guides-state';
import { SmzDialogsService } from '../../../modules/smz-dialogs/services/smz-dialogs.service';
import { SmzDialogBuilder } from '../../../builders/smz-dialogs/dialog-builder';

@Injectable({providedIn: 'root'})
export class SmzUiGuidesService {
  constructor(private dialogs: SmzDialogsService) { }

  public start(guide: SmzUiGuidesState): void {
    guide.context.step = 1;
    this.showCurrentStep(guide);
  }

  public showCurrentStep(guide: SmzUiGuidesState) {

    const currentStep = guide.context.step;
    const step = guide.steps[currentStep - 1];

    guide.callbacks.init(step);

    const dialogState = new SmzDialogBuilder<void>()
      .setTitle(step.title)
      .useAsOverlayPanel(step.elementId, guide)
        .setWidth(step.size.width)
        .setHeight(step.size.height)
        .setStyles(step.style.styleClass)
        .if(!step.highlight.enabled)
          .disableHighlight()
          .endIf
        .setHighlightMargin(step.highlight.margin)
        .offsetX(step.alignment.offsetX)
        .offsetY(step.alignment.offsetY)
        .setHighlightStyleClass(guide.styleClass.highlight.styleClass)
        .setOverlayPanelStylesClass(guide.styleClass.overlay.styleClass)
        .setOverlayBlendStylesClass(guide.styleClass.blend.styleClass)
        .setConcludedCallback((step) => guide.callbacks.concluded(step))
        .dialog
      .markdown(step.content)
      .build();

    this.dialogs.open(dialogState);
  }

}