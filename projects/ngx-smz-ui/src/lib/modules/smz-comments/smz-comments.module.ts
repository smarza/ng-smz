import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RbkPipesModule } from '../rbk-utils/pipes/rbk-pipes.module';
import { NgxSmzFormsModule } from '../smz-forms/smz-forms.module';
import { NgxSmzDataPipesModule } from '../../common/data-pipes/data-pipes.module';
import { SmzCommentsComponent } from './features/smz-comments/smz-comments.component';
import { SmzCommentsSectionComponent } from './features/smz-comments-section/smz-comments-section.component';
import { SmzMessagesModule } from '../smz-messages/smz-messages.module';
import { MentionableTextareaComponent } from './features/smz-comments/mentionable-textarea.component';
import { SmzButtonComponent, SmzTemplateDirective, SmzUiTreeComponent } from '@ngx-smz/ui-kit';

@NgModule({
  imports: [
    CommonModule,
    SmzButtonComponent,
    FormsModule,
    RbkPipesModule,
    NgxSmzFormsModule,
    SmzUiTreeComponent,
    SmzTemplateDirective,
    NgxSmzDataPipesModule,
    SmzMessagesModule,
    MentionableTextareaComponent
  ],
  exports: [
    SmzCommentsSectionComponent
  ],
  declarations: [
    SmzCommentsComponent,
    SmzCommentsSectionComponent
  ],
  providers: [],
})
export class NgxSmzCommentsModule { }
