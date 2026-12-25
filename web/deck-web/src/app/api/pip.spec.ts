import { TestBed } from '@angular/core/testing';
import { Pip } from './pip';

describe('Pip', () => {
  let service: Pip;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Pip);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
