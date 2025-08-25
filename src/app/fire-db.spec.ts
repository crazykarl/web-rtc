import { TestBed } from '@angular/core/testing';

import { FireDb } from './fire-db';

describe('FireDb', () => {
  let service: FireDb;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FireDb);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
