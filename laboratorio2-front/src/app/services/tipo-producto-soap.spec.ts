import { TestBed } from '@angular/core/testing';

import { TipoProductoSoap } from './tipo-producto-soap';

describe('TipoProductoSoap', () => {
  let service: TipoProductoSoap;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TipoProductoSoap);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
