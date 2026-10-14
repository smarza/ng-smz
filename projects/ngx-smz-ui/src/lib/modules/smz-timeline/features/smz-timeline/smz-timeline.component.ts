/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, max-len, @typescript-eslint/explicit-member-accessibility, no-console */
import { AfterContentInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ContentChildren, inject, Input, OnInit, QueryList, TemplateRef, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PrimeTemplate } from 'primeng/api';
import { SharedModule } from 'primeng/api';
import { TimelineModule } from 'primeng/timeline';
import { SmzCardsSource } from '../../../smz-cards/models/smz-cards-state';
import { SmzTimelineState } from '../../models/smz-timeline-state';
import { SafeContentPipeModule } from '../../../../common/pipes/safe-html.pipe';
import { NgxSmzCardsModule } from '../../../smz-cards/smz-cards.module';
import { SmzSelectComponent } from '@ngx-smz/ui-kit';

@Component({
  selector: 'smz-ui-timeline',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    SmzSelectComponent,
    TimelineModule,
    SafeContentPipeModule,
    NgxSmzCardsModule,
  ],
  templateUrl: './smz-timeline.component.html',
  styleUrls: ['./smz-timeline.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})

export class SmzTimelineComponent implements OnInit, AfterContentInit {
  private readonly cdr = inject(ChangeDetectorRef);
  @ContentChildren(PrimeTemplate) public templates: QueryList<PrimeTemplate>;
  @Input() public state: SmzTimelineState<any>;
  public headerTemplate: TemplateRef<any>;
  public contentTemplates: { type: string, template: TemplateRef<any> }[] = [];
  public ngOnInit(): void {
    if (this.state?.isDebug) {
      console.log('state', this.state);
    }
  }

  public ngAfterContentInit(): void {

    this.templates.forEach((item) => {

      const templateName = item.getType();
      if (templateName.includes('type')) {
        const type = templateName.split(':')[1];

        this.contentTemplates.push({
          type,
          template: item.template
        });
      }
      else {

        switch (templateName) {

        case 'header':
          this.headerTemplate = item.template;
          break;

        }

      }

    });
  }

  public updateMainSource(event: { value: SmzCardsSource<any> }): void {
    this.state.items$ = event.value.items$;
    this.cdr.markForCheck();
  }
}