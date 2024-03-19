import { TestBed } from '@angular/core/testing';

import { SmzUiLayoutsService } from './smz-ui-layouts.service';

describe('SmzUiLayoutsService', () => {
  let service: SmzUiLayoutsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SmzUiLayoutsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
