import { NgModule, Component, ComponentRef } from '@angular/core';
import { Router, NavigationStart } from '@angular/router';
import { TestBed, inject } from '@angular/core/testing';
import { Overlay } from '@angular/cdk/overlay';
import { Subject } from 'rxjs';

import { ConfirmModalConfig } from './modal.model';
import { ModalConfirmComponent } from './modal-confirm/modal-confirm.component';
import { ModalTipComponent } from './modal-tip/modal-tip.component';
import { SuiModalService } from './modal.service';

@Component({
  template: `
    <div></div>
  `,
})
class TestComponent {
  constructor(

  ) {}
}

@NgModule({
  declarations: [TestComponent],
  entryComponents: [
    TestComponent,
  ],
})
class TestModule {}

class ComponentRefStub {
  afterCloseSub = new Subject();

  instance = {
    id: 1,
    modalRef: {
      afterClose: this.afterCloseSub,
      close() {
        this.afterClose.next(true);
        this.afterClose.complete();
      },
    },
  };

  destroy() {}
}

class PopupRefStub {
  componentRef = new ComponentRefStub();

  attach() {
    return this.componentRef;
  }

  detach() {}
  dispose() {}
}

class OverlayStub {
  popupRef = new PopupRefStub();

  create() {
    return this.popupRef;
  }
}

class RouterStub {
  events = new Subject();
}

describe('ModaService', () => {
  let overlay: Overlay;
  let router: RouterStub;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TestModule],
      providers: [
        SuiModalService,
        {
          provide: Router,
          useClass: RouterStub,
        },
        {
          provide: Overlay,
          useClass: OverlayStub,
        },
      ],
    });

    overlay = TestBed.inject(Overlay);
    router = TestBed.inject(Router) as any;
  });

  it('should open modal', inject([SuiModalService], (service: SuiModalService) => {
    const subject = service.open(TestComponent);
    expect(Object.keys(service.cache).length).toEqual(1);

    service.cache[1].modalRef.close();
    expect(Object.keys(service.cache).length).toEqual(0);
  }));

  it('should close all on route change', inject([SuiModalService], (service: SuiModalService) => {
    const subject = service.open(TestComponent);
    expect(Object.keys(service.cache).length).toEqual(1);

    router.events.next(new NavigationStart(1, ''));
    expect(Object.keys(service.cache).length).toEqual(0);
  }));

  it('should open confirm modal', inject([SuiModalService], (service: SuiModalService) => {
    const config: ConfirmModalConfig = {
      title: 'Confirm',
      message: 'Message',
      type: 'danger',
    };
    spyOn(service, 'open');

    service.confirm(config);
    expect(service.open).toHaveBeenCalledWith(ModalConfirmComponent, {
      title: 'Confirm',
      data: {
        message: 'Message',
        type: 'danger',
      },
      size: 'sm',
    });
  }));

  it('should open info modal', inject([SuiModalService], (service: SuiModalService) => {
    const config: ConfirmModalConfig = {
      title: 'Info',
      message: 'Message',
    };
    spyOn(service, 'open');

    service.info(config);
    expect(service.open).toHaveBeenCalledWith(ModalTipComponent, {
      data: {
        type: 'info',
        title: 'Info',
        message: 'Message',
      },
      size: 'sm',
    });
  }));

  it('should open success modal', inject([SuiModalService], (service: SuiModalService) => {
    const config: ConfirmModalConfig = {
      title: 'Success',
      message: 'Message',
    };
    spyOn(service, 'open');

    service.success(config);
    expect(service.open).toHaveBeenCalledWith(ModalTipComponent, {
      data: {
        type: 'success',
        title: 'Success',
        message: 'Message',
      },
      size: 'sm',
    });
  }));

  it('should open warning modal', inject([SuiModalService], (service: SuiModalService) => {
    const config: ConfirmModalConfig = {
      title: 'Warning',
      message: 'Message',
    };
    spyOn(service, 'open');

    service.warning(config);
    expect(service.open).toHaveBeenCalledWith(ModalTipComponent, {
      data: {
        type: 'warning',
        title: 'Warning',
        message: 'Message',
      },
      size: 'sm',
    });
  }));

  it('should open error modal', inject([SuiModalService], (service: SuiModalService) => {
    const config: ConfirmModalConfig = {
      title: 'Error',
      message: 'Message',
    };
    spyOn(service, 'open');

    service.error(config);
    expect(service.open).toHaveBeenCalledWith(ModalTipComponent, {
      data: {
        type: 'error',
        title: 'Error',
        message: 'Message',
      },
      size: 'sm',
    });
  }));
});
