import { TestBed } from '@angular/core/testing';

import { ProductoSoap } from './producto-soap';

describe('ProductoSoap', () => {
  let service: ProductoSoap;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductoSoap);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
