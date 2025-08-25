import { TestBed } from '@angular/core/testing';

import { WebRtc } from './web-rtc';

describe('WebRtc', () => {
  let service: WebRtc;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WebRtc);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
