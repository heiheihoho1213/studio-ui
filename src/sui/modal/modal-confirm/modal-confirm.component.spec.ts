import { NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TranslatePipeStub } from '../../../mock';
import { ModalConfirmComponent } from './modal-confirm.component';
import { SuiModalRef, SUI_MODAL_DATA } from '../modal.module';

class SuiModalRefStub {
  close() {}
}

describe('ModalConfirmComponent', () => {
  let component: ModalConfirmComponent;
  let fixture: ComponentFixture<ModalConfirmComponent>;
  let modalRef: SuiModalRef;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [
        ModalConfirmComponent,
        TranslatePipeStub,
      ],
      providers: [
        {
          provide: SuiModalRef,
          useClass: SuiModalRefStub,
        },
        {
          provide: SUI_MODAL_DATA,
          useValue: {},
        },
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    modalRef = TestBed.inject(SuiModalRef);

    fixture = TestBed.createComponent(ModalConfirmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should confirm/cancel', () => {
    spyOn(modalRef, 'close');

    component.confirm();
    expect(modalRef.close).toHaveBeenCalledWith(true);

    component.cancel();
    expect(modalRef.close).toHaveBeenCalledWith(false);
  });
});
