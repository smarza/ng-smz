import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { NgxSmzCommentsModule, SmzCommentsState } from '@ngx-smz/core';
import { DemoCodeBlockComponent } from '../../../components/demo-code-block/demo-code-block.component';
import { DemosTocService } from '../../../layout/demos-toc.service';
import { COMMENTS_USE_CASES, CommentsUseCase } from './comments-use-cases';

interface CachedCommentsUseCase {
  useCase: CommentsUseCase;
  state: SmzCommentsState;
}

@Component({
  selector: 'app-comments-demo',
  standalone: true,
  imports: [NgxSmzCommentsModule, DemoCodeBlockComponent],
  templateUrl: './comments-demo.component.html',
  styleUrl: './comments-demo.component.scss',
})
export class CommentsDemoComponent implements OnInit {
  public cachedUseCases: CachedCommentsUseCase[] = [];

  private readonly tableOfContentsService = inject(DemosTocService);
  private readonly destroyRef = inject(DestroyRef);

  public ngOnInit(): void {
    this.cachedUseCases = COMMENTS_USE_CASES.map((useCase) => ({
      useCase,
      state: useCase.getConfig(),
    }));

    const tableOfContentsItems = COMMENTS_USE_CASES.map((useCase) => ({
      id: useCase.id,
      label: useCase.title,
    }));

    this.tableOfContentsService.setItems(tableOfContentsItems);

    this.destroyRef.onDestroy(() => this.tableOfContentsService.clear());
  }
}
