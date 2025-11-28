import { TestBed } from '@angular/core/testing';

import { ClienteServiceServiceTs } from './cliente-service.service.ts';

describe('ClienteServiceServiceTs', () => {
  let service: ClienteServiceServiceTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ClienteServiceServiceTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
