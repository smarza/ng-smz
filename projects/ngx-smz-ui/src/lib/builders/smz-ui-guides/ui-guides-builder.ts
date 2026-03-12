import { SmzUiGuidesState, SmzUiGuidesStep } from '../../standalones/smz-ui-guides/models/smz-ui-guides-state';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzUiGuidesCustomStylesBuilder } from './custom-styles-builder';
import { SmzUiGuidesDefaultStepBuilder } from './default-step-builder';
import { SmzUiGuidesStepBuilder } from './step-builder';
import { SmzUiGuidesStepOverridesBuilder } from './step-overrides-builder';

export class SmzUiGuidesBuilder extends SmzBuilderUtilities<SmzUiGuidesBuilder> {
  protected override that = this;
  public guidesState: SmzUiGuidesState = {
    context: {
      step: 1
    },
    steps: [],
    locale: null,
    allowBackNavigation: false,
    showSummaryCount: false,
    styleClass: {
      overlay: { styleClass: '' },
      highlight: { styleClass: '' },
      blend: { styleClass: '' }
    },
    callbacks: {
      init: () => {},
      concluded: () => {}
    },
  };

  public defaultStepRef: SmzUiGuidesStep = {
    number: 0,
    elementId: '',
    title: '',
    content: '',
    alignment: {
      offsetX: 0,
      offsetY: 0,
    },
    size: {
      width: '600px',
      height: '400px'
    },
    style: {
      styleClass: ''
    },
    highlight: {
      enabled: true,
      margin: 0
    }
  };

  constructor() {
    super();
    this.setLocale('pt-BR');
  }

  public defaults(): SmzUiGuidesDefaultStepBuilder {
    return new SmzUiGuidesDefaultStepBuilder(this.that);
  }

  public step(elementId: string): SmzUiGuidesStepBuilder {
    return new SmzUiGuidesStepBuilder(this.that, elementId);
  }

  public override(): SmzUiGuidesStepOverridesBuilder {
    return new SmzUiGuidesStepOverridesBuilder(this.that);
  }

  public setInitCallback(callback: (step: SmzUiGuidesStep) => void): SmzUiGuidesBuilder {
    this.guidesState.callbacks.init = callback;
    return this.that;
  }

  public setConcludedCallback(callback: (step: SmzUiGuidesStep) => void): SmzUiGuidesBuilder {
    this.guidesState.callbacks.concluded = callback;
    return this.that;
  }

  public setLocale(language: 'pt-BR' | 'en-US'): SmzUiGuidesBuilder {

    switch (language) {
    case 'pt-BR':
      this.guidesState.locale = {
        code: language,
        previousButton: 'Voltar',
        nextButton: 'Avançar',
        concludeButton: 'Concluir'
      };

      break;

    case 'en-US':

      this.guidesState.locale = {
        code: language,
        previousButton: 'Back',
        nextButton: 'Next',
        concludeButton: 'Finish'
      };

      break;

    default:
      break;
    }

    return this.that;
  }

  public allowBackNavigation(): SmzUiGuidesBuilder {
    this.guidesState.allowBackNavigation = true;
    return this.that;
  }

  public showSummaryCount(): SmzUiGuidesBuilder {
    this.guidesState.showSummaryCount = true;
    return this.that;
  }

  public customStyles(): SmzUiGuidesCustomStylesBuilder {
    return new SmzUiGuidesCustomStylesBuilder(this.that);
  }

  public build(): SmzUiGuidesState {

    if (this.guidesState.steps.length === 0) {
      throw Error('You can\'t build a guide without steps.');
    }

    return this.guidesState;
  }
}