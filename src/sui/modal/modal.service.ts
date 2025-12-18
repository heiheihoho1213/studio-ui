import {
  Injectable,
  ComponentFactoryResolver,
  ApplicationRef,
  Injector,
  ComponentRef,
} from '@angular/core';
import { Router, Event, NavigationStart } from '@angular/router';
import {
  Overlay,
  OverlayRef,
  OverlayConfig,
} from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { Observable } from 'rxjs';

import { ModalConfirmComponent } from './modal-confirm/modal-confirm.component';
import { ModalTipComponent } from './modal-tip/modal-tip.component';
import { ModalContainerComponent } from './modal-container/modal-container.component';

import {
  ConfirmModalConfig,
  SuiModalConfig,
  ComponentType,
  ResponseError,
} from './modal.model';

@Injectable()
export class SuiModalService {
  // 缓存已经打开的对话框的ref引用，对话框关闭后需要清理`cache`
  cache: {[modalId: number]: ModalContainerComponent} = {};

  constructor(
    private injector: Injector,
    private router: Router,
    private overlay: Overlay,
  ) {
    // 在路由开始变化时关闭当前所有对话框
    router.events.subscribe((event: Event) => {
      if (!(event instanceof NavigationStart)) {
        return;
      }
      this.closeAll();
    });
  }

  private addCache(modalContainerInstance: ModalContainerComponent) {
    const {id, modalRef} = modalContainerInstance;
    this.cache[id] = modalContainerInstance;
  }

  private removeCache(modalId: number) {
    delete this.cache[modalId];
  }

  // 关闭所有对话框
  closeAll() {
    Object.keys(this.cache).forEach((modalId) => {
      const modal: ModalContainerComponent = this.cache[modalId];
      modal.modalRef.close();
    });
  }

  open<T>(Component: ComponentType<T>, config: SuiModalConfig = {}): Observable<any> {
    const overlayConfig = new OverlayConfig();
    const popupRef = this.overlay.create(overlayConfig);

    const modalContainerPortal = new ComponentPortal(ModalContainerComponent);
    const modalContainerRef = popupRef.attach(modalContainerPortal);
    const {instance: modalContainerInstance} = modalContainerRef;

    // 为modalContainer实例传入需要挂载的组件，以及组件的配置项
    modalContainerInstance.modalBodyComponent = Component;
    modalContainerInstance.config = config;

    this.addCache(modalContainerInstance);

    const complete = () => {
      modalContainerRef.destroy();
      popupRef.detach();
      popupRef.dispose();
      this.removeCache(modalContainerInstance.id);
    };

    // 在对话框关闭时，销毁ModalContainer实例
    modalContainerInstance.modalRef.afterClose.subscribe({ complete });

    // 在实现了ControlValueAccessor接口的组件（即能使用ngModel指令的组件）上触发blur事件，
    // 会在同一轮循环内改变ngModel的值，从而抛出ExpressionChangedAfterItHasBeenCheckedError
    setTimeout(() => {
      (<HTMLElement>document.activeElement).blur();
    });

    return modalContainerInstance.modalRef.afterClose;
  }

  confirm(config: ConfirmModalConfig): Observable<boolean> {
    const {title, message, type} = config;
    return this.open(ModalConfirmComponent, {
      title,
      data: {message, type},
      size: 'sm',
    });
  }

  success(config: ConfirmModalConfig): Observable<any> {
    const title = config.title || 'SUI.MODAL.SUCCESS';
    return this.open(ModalTipComponent, {
      data: {
        type: 'success',
        title: title,
        message: config.message,
      },
      size: 'sm',
    });
  }

  info(config: ConfirmModalConfig): Observable<any> {
    const title = config.title || 'SUI.MODAL.INFO';
    return this.open(ModalTipComponent, {
      data: {
        type: 'info',
        title: title,
        message: config.message,
      },
      size: 'sm',
    });
  }

  warning(config: ConfirmModalConfig): Observable<any> {
    const title = config.title || 'SUI.MODAL.WARNING';
    return this.open(ModalTipComponent, {
      data: {
        type: 'warning',
        title: title,
        message: config.message,
      },
      size: 'sm',
    });
  }

  error(config: ConfirmModalConfig): Observable<any> {
    const title = config.title || 'SUI.MODAL.ERROR';
    const message = config.message || 'SUI.MODAL.UNKNOWN_ERROR';
    return this.open(ModalTipComponent, {
      data: {
        type: 'error',
        title: title,
        message: message,
      },
      size: 'sm',
    });
  }
}
