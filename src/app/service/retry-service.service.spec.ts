import { TestBed } from '@angular/core/testing';

import { RetryServiceService } from './retry-service.service';

describe('RetryServiceService', () => {
  let service: RetryServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RetryServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
