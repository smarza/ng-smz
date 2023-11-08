import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { smzAuthGuard } from './smz-auth.guard';

describe('smzAuthGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => smzAuthGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
