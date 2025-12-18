import { Component, Inject, OnInit, HostBinding } from '@angular/core';

import { SuiModalRef } from '../modal-ref.service';
import { SUI_MODAL_DATA } from '../modal-token';

@Component({
  selector: 'sui-modal-tip',
  templateUrl: './modal-tip.component.html',
})
export class ModalTipComponent implements OnInit {
  @HostBinding('class.sui-modal-tip') hostClass = true;

  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;

  constructor(
    private modalRef: SuiModalRef,
    @Inject(SUI_MODAL_DATA) data,
  ) {
    this.type = data.type;
    this.title = data.title;
    this.message = data.message;
  }

  ngOnInit() {
  }

  confirm() {
    this.modalRef.close(true);
  }

  cancel() {
    this.modalRef.close(false);
  }

}
