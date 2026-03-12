import { Injectable } from '@angular/core';
import { ComponentData } from '../../../common/modules/inject-content/models/injectable.model';
import { HtmlContentComponent } from '../features/html-content/html-content.component';
import { MessageContentComponent } from '../features/message-content/message-content.component';
import { TableContentComponent } from '../features/table-content/table-content.component';
import { isArray } from '../../../common/utils/utils';
import { SmzDialog } from '../models/smz-dialogs';
import { mergeClone } from '../../../common/utils/deep-merge';
import { SmzForm } from '../../smz-forms/models/smz-forms';
import { FormGroupComponent } from '../../smz-forms/features/form-group/form-group.component';
import { DocumentContentComponent } from '../features/document-content/document-content.component';
import { MarkdownContentComponent } from '../features/markdown-content/markdown-content.component';
import { MessageFromObservableContentComponent } from '../features/message-from-observable-content/message-from-observable-content.component';
/* eslint-disable no-underscore-dangle -- _context is dialog API */
/* eslint-disable no-case-declarations -- switch case scoping */
import { BehaviorSubject, map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SmzFeaturesService {
  public createInjectables(data: SmzDialog<unknown>): void {
    for (const feature of data.features) {
      const featureTemplate = mergeClone(data._context.featureTemplate, feature.template);

      switch (feature.type) {
      case 'form': {
        const featureData = feature.data as SmzForm<unknown>;

        data._context.injectables.push({
          component: FormGroupComponent,
          inputs: [{ data: feature.data, input: 'config' }],
          outputs: [{
            output: 'statusChanges', callback: (event: { data?: unknown }): void => {
              data._context.advancedResponse[featureData.formId] = event.data;

              data._context.simpleResponse = {};

              for (const key of Object.keys(data._context.advancedResponse)) {
                const simple = data._context.simpleResponse as Record<string, unknown>;
                const advanced = data._context.advancedResponse[key] as Record<string, unknown>;
                data._context.simpleResponse = { ...simple, ...advanced };
              }

              // data._context.simpleResponse = { ...data._context.simpleResponse, ...event.data };
              // data._context.simpleResponse = { ...data._context.simpleResponse, ...event.data };
            }
          }],
          template: featureTemplate,
          type: feature.type
        });
        break;
      }

      case 'message': {
        const message = isArray(feature.data) ? (feature.data as string[]).join('<br>') : feature.data;

        data._context.injectables.push({
          component: MessageContentComponent,
          inputs: [{ data: message, input: 'data' }],
          outputs: [],
          template: featureTemplate,
          type: feature.type
        });
        break;
      }

      case 'messageFromSubject': {
        const messageFromSubjectData: BehaviorSubject<string[]> = feature.data as BehaviorSubject<string[]>;
        const messageFromSubject = messageFromSubjectData.pipe(map(stringsArray => stringsArray.join('<br>')));

        data._context.injectables.push({
          component: MessageFromObservableContentComponent,
          inputs: [{ data: messageFromSubject, input: 'data' }],
          outputs: [],
          template: featureTemplate,
          type: feature.type
        });
        break;
      }

      case 'html': {
        const html = isArray(feature.data) ? (feature.data as string[]).join('<br>') : feature.data;

        data._context.injectables.push({
          component: HtmlContentComponent,
          inputs: [{ data: html, input: 'data' }],
          outputs: [],
          template: featureTemplate,
          type: feature.type
        });
        break;
      }

      case 'markdown':
        data._context.injectables.push({
          component: MarkdownContentComponent,
          inputs: [{ data: feature.data, input: 'data' }],
          outputs: [],
          template: featureTemplate,
          type: feature.type
        });
        break;

      case 'table': {
        const tableData = feature.data as unknown as { items$: unknown; state: unknown };

        data._context.injectables.push({
          component: TableContentComponent,
          inputs: [{ data: tableData.items$, input: 'items$' }, { data: tableData.state, input: 'state' }],
          outputs: [],
          template: featureTemplate,
          type: feature.type
        });
        break;
      }

      case 'document': {
        const documentData = feature.data as unknown as { state: unknown };

        data._context.injectables.push({
          component: DocumentContentComponent,
          inputs: [{ data: documentData.state, input: 'state' }],
          outputs: [],
          template: featureTemplate,
          type: feature.type
        });
        break;
      }

      case 'component':
        data._context.injectables.push({
          ...feature.data as ComponentData,
          template: featureTemplate,
          type: feature.type
        });
        break;
      default:
        break;
      }

    }

  }

}