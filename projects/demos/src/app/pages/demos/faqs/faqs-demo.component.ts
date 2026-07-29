import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { DemoCodeBlockComponent } from '../../../components/demo-code-block/demo-code-block.component';
import { DemosTocService } from '../../../layout/demos-toc.service';
import { FAQS_USE_CASES, FaqsUseCase } from './faqs-use-cases';

@Component({
  selector: 'app-faqs-demo',
  standalone: true,
  imports: [DemoCodeBlockComponent],
  templateUrl: './faqs-demo.component.html',
  styleUrl: './faqs-demo.component.scss',
})
export class FaqsDemoComponent implements OnInit {
  public readonly useCases: FaqsUseCase[] = FAQS_USE_CASES;

  private readonly tableOfContentsService = inject(DemosTocService);
  private readonly destroyRef = inject(DestroyRef);

  public ngOnInit(): void {
    const tableOfContentsItems = FAQS_USE_CASES.map((useCase) => ({
      id: useCase.id,
      label: useCase.title,
    }));

    this.tableOfContentsService.setItems(tableOfContentsItems);

    this.destroyRef.onDestroy(() => this.tableOfContentsService.clear());
  }
}
