import { TestBed } from '@angular/core/testing';

import { SmzUiPrimengService } from './smz-ui-primeng.service';

describe('SmzUiPrimengService', () => {
  let service: SmzUiPrimengService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SmzUiPrimengService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
