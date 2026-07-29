import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { DemoCodeBlockComponent } from '../../../components/demo-code-block/demo-code-block.component';
import { DemosTocService } from '../../../layout/demos-toc.service';
import {
  NOTIFICATIONS_USE_CASES,
  NotificationsUseCase,
} from './notifications-use-cases';

@Component({
  selector: 'app-notifications-demo',
  standalone: true,
  imports: [DemoCodeBlockComponent],
  templateUrl: './notifications-demo.component.html',
  styleUrl: './notifications-demo.component.scss',
})
export class NotificationsDemoComponent implements OnInit {
  public readonly useCases: NotificationsUseCase[] = NOTIFICATIONS_USE_CASES;

  private readonly tableOfContentsService = inject(DemosTocService);
  private readonly destroyRef = inject(DestroyRef);

  public ngOnInit(): void {
    const tableOfContentsItems = NOTIFICATIONS_USE_CASES.map((useCase) => ({
      id: useCase.id,
      label: useCase.title,
    }));

    this.tableOfContentsService.setItems(tableOfContentsItems);

    this.destroyRef.onDestroy(() => this.tableOfContentsService.clear());
  }
}
