import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OverlayModule } from '@angular/cdk/overlay';
import { I18nModule } from '../i18n/i18n.module';
import { IconModule } from '../icon/icon.module';
import { BtnModule } from '../btn/btn.module';

import { ModalContainerComponent } from './modal-container/modal-container.component';
import { ModalConfirmComponent } from './modal-confirm/modal-confirm.component';
import { ModalTipComponent } from './modal-tip/modal-tip.component';
import { ModalCountService } from './modal-count.service';
import { SuiModalService } from './modal.service';

export * from './modal-confirm/modal-confirm.component';
export * from './modal-container/modal-container.component';
export * from './modal-tip/modal-tip.component';
export * from './modal-count.service';
export * from './modal-ref.service';
export * from './modal-token';
export * from './modal.service';
export * from './modal.model';

@NgModule({
  imports: [
    CommonModule,
    OverlayModule,
    I18nModule,
    IconModule,
    BtnModule,
  ],
  declarations: [
    ModalContainerComponent,
    ModalConfirmComponent,
    ModalTipComponent,
  ],
  exports: [
    ModalContainerComponent,
    ModalConfirmComponent,
    ModalTipComponent,
  ],
  providers: [
    ModalCountService,
    SuiModalService,
  ],
  entryComponents: [
    ModalContainerComponent,
    ModalConfirmComponent,
    ModalTipComponent,
  ],
})
export class ModalModule { }
