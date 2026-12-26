import { TestBed } from '@angular/core/testing';
import { ScalingApp } from './scaling-app';

describe('ScalingApp', () => {
  let service: ScalingApp;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ScalingApp);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
