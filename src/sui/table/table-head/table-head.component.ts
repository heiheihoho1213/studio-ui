import {
  Component,
  Input,
  Output,
  HostBinding,
  ElementRef,
  EventEmitter,
  Host,
  AfterContentInit,
  OnDestroy,
} from '@angular/core';

import { TableFlexService } from '../table-service/table-flex.service';
import { TableResizeService } from '../table-service/table-resize.service';

@Component({
  selector: 'sui-table-head',
  template: '<ng-content></ng-content>',
})
export class TableHeadComponent implements AfterContentInit, OnDestroy {
  @HostBinding('class.sui-table-head') hostClass = true;

  constructor(
    public element: ElementRef,
    private tableFlex: TableFlexService,
    private tableResize: TableResizeService,
  ) { }

  ngAfterContentInit() {
    this.tableFlex.register(this.element.nativeElement);
    this.tableResize.registerHeader(this.element.nativeElement);
  }

  ngOnDestroy() {
    this.tableFlex.unregister(this.element.nativeElement);
  }
}
