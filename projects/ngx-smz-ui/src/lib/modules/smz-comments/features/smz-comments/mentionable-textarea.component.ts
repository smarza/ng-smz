/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, ViewEncapsulation } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { ListboxModule } from 'primeng/listbox';
import { SmzTextareaDirective } from '@ngx-smz/ui-kit';

@Component({
  imports: [FormsModule, SmzTextareaDirective, ListboxModule],
  selector: 'mentionable-textarea',
  template: `
    <div class="w-full">
      <textarea smzTextarea [(ngModel)]="commentText" (keyup)="onTextChange($event)" rows="5"></textarea>
      @if (filteredUsers.length > 0) {
        <ul class="mention-suggestions">
          @for (user of filteredUsers; track user) {
            <li (click)="selectUser(user)">{{ user }}</li>
          }
        </ul>
      }
    </div>
    `,
  styles: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class MentionableTextareaComponent {
  @Input() public users: string[] = [];
  @Output() public commentCreated = new EventEmitter<string>();

  public commentText = '';
  public filteredUsers: string[] = [];

  constructor() {}

  public onTextChange(event: KeyboardEvent): void {
    const textareaValue = this.commentText;
    const mentionMatch = textareaValue.match(/@([\w]*)$/);

    if (mentionMatch) {
      const mentionText = mentionMatch[1];
      this.filteredUsers = this.users.filter(user => user.toLowerCase().startsWith(mentionText.toLowerCase()));
    }
    else {
      this.filteredUsers = [];
    }
  }

  public selectUser(user: string): void {
    const mentionMatch = this.commentText.match(/@([\w]*)$/);
    if (mentionMatch) {
      const mentionText = mentionMatch[0];
      this.commentText = this.commentText.replace(mentionText, `@${user} `);
      this.filteredUsers = [];
    }
  }

  public createComment(): void {
    this.commentCreated.emit(this.commentText);
    this.commentText = '';
  }
}
