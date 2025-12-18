import {
  ComponentRef,
  Component,
  ElementRef,
  HostBinding,
  OnInit,
  EventEmitter,
  ViewContainerRef,
  ViewChild,
  ChangeDetectorRef,
  AfterViewInit,
  ComponentFactoryResolver,
  Injector,
} from '@angular/core';
import cloneDeep from 'lodash-es/cloneDeep';

import { ModalCountService } from '../modal-count.service';
import { SuiModalRef } from '../modal-ref.service';
import { SuiModalConfig, ComponentType } from '../modal.model';
import { SUI_MODAL_DATA } from '../modal-token';

let modalId = 0;

const count = new ModalCountService();

@Component({
  templateUrl: './modal-container.component.html',
  providers: [
    SuiModalRef,
  ],
})
export class ModalContainerComponent implements OnInit, AfterViewInit {
  @HostBinding('class.sui-modal') hostClass = true;
  // 标题
  title: string;

  // 尺寸
  size: string;

  // 点击背景关闭
  backdropClose = false;

  // 当前组件的实例，在关闭对话框时，需要手动销毁
  // componentRef: ComponentRef<ModalContainerComponent>;

  // 对话框内部挂载组件的容器
  @ViewChild('modalBody', {
    read: ViewContainerRef,
  }) modalBody: ViewContainerRef;

  // 对话框内部挂载的组件
  modalBodyComponent: ComponentType<any>;

  // 对话框内部挂载组件的配置信息
  config: SuiModalConfig;

  // 当前对话框的id
  id = ++modalId;

  // 在对话框开启时，监听document keydown事件的回调
  documentEscapeListener = (function(event: KeyboardEvent) {
    const {code} = event;
    if (code !== 'Escape') {
      return;
    }
    if (this.count.last === this.id) {
      this.close(null);
    }
  }).bind(this);

  // 已打开对话框的计数器
  count = count;

  constructor(
    private element: ElementRef,
    private componentFactoryResolver: ComponentFactoryResolver,
    private changeDetectorRef: ChangeDetectorRef,
    public modalRef: SuiModalRef,
  ) {}

  ngOnInit() {
    this.open();
    const clean = this.clean.bind(this);
    this.modalRef.afterClose
    .subscribe({ complete: clean });
  }

  ngAfterViewInit() {
    if (!this.modalBodyComponent) {
      return;
    }
    const {data = {}, title, backdropClose = false, size = 'md', injector: parentInjector} = this.config;

    // 处理注入依赖
    const injector = Injector.create({
      providers: [
        {
          provide: SUI_MODAL_DATA,
          useValue: cloneDeep(data),
        },
        {
          provide: SuiModalRef,
          useValue: this.modalRef,
        },
      ],
      parent: parentInjector,
    });

    // 生成内部组件实例
    const componentFactory = this.componentFactoryResolver.resolveComponentFactory(this.modalBodyComponent);
    const childView = this.modalBody.createComponent(componentFactory, undefined, injector);

    this.changeDetectorRef.detach();
    this.title = title;
    this.size = size;
    this.backdropClose = backdropClose;
    this.changeDetectorRef.markForCheck();
    this.changeDetectorRef.detectChanges();
    this.changeDetectorRef.reattach();
  }

  open() {
    this.count.add(this.id);
    document.body.classList.add('sui-modal-open');
    document.addEventListener('keydown', this.documentEscapeListener);
  }

  clean() {
    this.count.remove();
    if (this.count.empty) {
      document.body.classList.remove('sui-modal-open');
    }
    document.removeEventListener('keydown', this.documentEscapeListener);
  }

  // 通过点击背景或关闭按钮方式关闭对话框
  close() {
    if (this.modalRef.beforeClose.observers.length > 0) {
      this.modalRef.beforeClose.next();
    } else {
      this.modalRef.afterClose.complete();
    }
  }
}
