import {
  Component,
  OnInit,
  HostBinding,
  Host,
  ElementRef,
  Input,
  Output,
  EventEmitter,
  OnDestroy,
  AfterContentInit,
} from '@angular/core';

import { TableFlexService } from '../table-service/table-flex.service';
import { TableResizeService } from '../table-service/table-resize.service';

@Component({
  selector: 'sui-table-row',
  template: '<ng-content></ng-content>',
})
export class TableRowComponent implements AfterContentInit, OnDestroy {
  @HostBinding('class.sui-table-row') hostClass = true;

  constructor(
    public element: ElementRef,
    private tableFlex: TableFlexService,
    private tableResize: TableResizeService,
  ) { }

  ngAfterContentInit() {
    this.tableFlex.register(this.element.nativeElement);
    this.tableResize.registerRow(this.element.nativeElement);
  }

  ngOnDestroy() {
    this.tableFlex.unregister(this.element.nativeElement);
    this.tableResize.unregisterRow(this.element.nativeElement);
  }
}
