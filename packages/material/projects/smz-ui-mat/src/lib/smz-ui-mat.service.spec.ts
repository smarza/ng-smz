import { TestBed } from '@angular/core/testing';

import { SmzUiMatService } from './smz-ui-mat.service';

describe('SmzUiMatService', () => {
  let service: SmzUiMatService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SmzUiMatService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
