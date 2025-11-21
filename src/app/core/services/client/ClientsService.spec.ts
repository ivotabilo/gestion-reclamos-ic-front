import { TestBed } from '@angular/core/testing';
import { Client } from '../../../shared/models/client';
import { ClientsService } from './clients-service';


describe('ClientsService', () => {
  let service: ClientsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ClientsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
