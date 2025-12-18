import { Component, Inject, HostBinding } from '@angular/core';

import { SuiModalRef } from '../modal-ref.service';
import { SUI_MODAL_DATA } from '../modal-token';

@Component({
  templateUrl: './modal-confirm.component.html',
})
export class ModalConfirmComponent {
  @HostBinding('class.sui-modal-confirm') hostClass = true;

  message: string;
  type: string;

  constructor(
    private modalRef: SuiModalRef,
    @Inject(SUI_MODAL_DATA) data,
  ) {
    this.message = data.message;
    this.type = data.type || 'success';
  }

  confirm() {
    this.modalRef.close(true);
  }

  cancel() {
    this.modalRef.close(false);
  }

}
