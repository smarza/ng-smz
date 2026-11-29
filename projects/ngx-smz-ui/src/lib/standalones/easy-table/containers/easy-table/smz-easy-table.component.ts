/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Component, Input, OnInit, ChangeDetectorRef, OnDestroy, TemplateRef, ContentChildren, QueryList, AfterContentInit } from '@angular/core';
import { Observable } from 'rxjs';
import { SmzEasyTableState } from '../../models/smz-easy-table-state';
import { TableContentService } from '../../services/table-content.service';
import { TableDataSourceService } from '../../services/table-data-source.service';
import { SmzTemplateDirective } from '@ngx-smz/ui-kit';

@Component({
  selector: 'smz-easy-table',
  templateUrl: 'smz-easy-table.component.html',
  providers: [TableDataSourceService, TableContentService],
  standalone: false
})

export class SmzEasyTableComponent implements OnInit, AfterContentInit, OnDestroy {
  @Input() public state: SmzEasyTableState;
  @Input() public dataSource: Observable<any[]>;
  @ContentChildren(SmzTemplateDirective) templates: QueryList<SmzTemplateDirective>;

  constructor(public cdr: ChangeDetectorRef, public dataService: TableDataSourceService, public contentService: TableContentService) {
  }

  ngOnInit() {
    this.dataService.cdr = this.cdr;
    this.dataService.source$ = this.dataSource;
    this.dataService.state = this.state;
    this.dataService.setupListener();
  }

  public ngAfterContentInit() {

    this.contentService.templates = this.templates;
    this.contentService.state = this.state;
    this.contentService.init();

  }

  public ngOnDestroy(): void {
    this.dataService.disconnect();
  }
}