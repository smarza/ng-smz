/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type, local-rules/no-unknown-member-access */
import { Component, Input, ChangeDetectionStrategy, ChangeDetectorRef, ViewEncapsulation } from '@angular/core';
import { Store } from '@ngxs/store';
import { CommentsUiActions } from '../../../../state/ui/comments/comments.actions';
import { SmzPresets } from '../../../smz-dialogs/models/smz-presets';
import { SmzDialogsService } from '../../../smz-dialogs/services/smz-dialogs.service';
import { CommentsDialogs } from './../../functions/comments.dialogs';
import { CreateComment } from './../../models/create-comment';
import { resolveCommentDate, SmzCommentsDetails } from './../../models/comments-details';
import { SmzUiTreeNode } from '@ngx-smz/ui-kit';

@Component({
  selector: 'smz-comments',
  template: `
  <!-- <mentionable-textarea [users]="users" class="w-full"></mentionable-textarea> -->
  @if (data.length > 0) {
    <ui-tree [value]="data">
      <ng-template let-node smzTemplate="default">
        <!-- CONTAINER -->
        <div class="grid grid-nogutter items-start justify-start flex-nowrap gap-3 mb-3 py-1">
          <!-- AVATAR -->
          <img class="w-20" [src]="node.data.avatar | safeUrl"/>
          <!-- CONTENT -->
          <div class="col grid grid-nogutter flex-col items-start justify-start gap-2">
            <!-- NAME AND DATE -->
            <div class="grid grid-nogutter items-center justify-start gap-2">
              <!-- DISPLAY NAME -->
              <div class="font-bold leading-4">{{ node.data.displayName }}</div>
              <!-- DATE: lastUpdated → timestamp → date -->
              <div class="text-xs pt-px">{{ resolveCommentDate(node.data) | simpleCalendar : 'fromNow' }}</div>
            </div>
            <!-- MESSAGE -->
            <div [innerHTML]="node.label | safeHtml"></div>
            <!-- ACTIONS -->
            @if (state.response.enabled) {
              <a class="cursor-pointer text-sm" (click)="showCreateDialog(node)">{{ state.locale.answser }}</a>
            }
          </div>
        </div>
      </ng-template>
    </ui-tree>
  } @else {
    <smz-icon-message [icon]="'far fa-comment'" [message]="state.locale.emptyMessage" [comment]="state.locale.firstMessage"></smz-icon-message>
  }

  `,
  styleUrls: ['./smz-comments.component.scss'],
  changeDetection: ChangeDetectionStrategy.Default,
  encapsulation: ViewEncapsulation.None,
  standalone: false
})

export class SmzCommentsComponent {
  @Input() public state: SmzCommentsState;
  @Input() public data: SmzUiTreeNode<SmzCommentsDetails>[] = [];
  // public users: string[] = ['john.doe', 'jane.doe', 'jim.beam'];

  public readonly resolveCommentDate = resolveCommentDate;

  constructor(public cdf: ChangeDetectorRef, private dialogs: SmzDialogsService, private store: Store) {

  }

  public showCreateDialog(parent: SmzUiTreeNode<SmzCommentsDetails>): void {
    this.dialogs.open({
      presetId: SmzPresets.SimpleCrud,
      title: 'Novo Comentário',
      features: [CommentsDialogs.getComment(this.state.focus)],
      callbacks: {
        onConfirm: (data: { comment?: string }) => {
          const comment = data.comment;

          const creation: CreateComment = {
            entityId: this.state.entityId,
            parentId: parent?.key,
            comment: comment.replace(/(?:\r\n|\r|\n)/g, '<br>',).replace(/<br><br>/mg, '<br>')
          };

          this.store.dispatch(new CommentsUiActions.Create(creation));
        }
      }
    });

  }

}

export interface SmzCommentsState {
  entityId: string;
  loadOnInit: boolean;
  fullWidth: boolean;
  focus: boolean;
  response: {
    enabled: boolean;
  }
  locale: {
    code: 'pt-BR' | 'en-US';
    title: string;
    emptyMessage: string;
    refreshButton: string;
    createButton: string;
    updateMessage: string;
    firstMessage: string;
    answser: string;
  }
}

export type { SmzCommentsDetails } from './../../models/comments-details';
