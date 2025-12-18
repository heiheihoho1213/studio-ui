import { TestBed, inject } from '@angular/core/testing';

import { SuiModalRef } from './modal-ref.service';

describe('SuiModalRef', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [SuiModalRef],
    });
  });

  it('should be created', inject([SuiModalRef], (service: SuiModalRef) => {
    expect(service).toBeTruthy();
  }));
});
