import {
  Component,
  OnInit,
  OnDestroy,
  HostBinding,
  Host,
  ElementRef,
  Input,
  Output,
  AfterContentInit,
  EventEmitter,
} from '@angular/core';

import { TableSortService } from '../table-service/table-sort.service';

@Component({
  selector: 'sui-table-sort',
  templateUrl: './table-sort.component.html',
})
export class TableSortComponent implements AfterContentInit, OnDestroy {
  @HostBinding('class.sui-table-sort') hostClass = true;
  @Input() key: string;

  order: 'asc' | 'desc';

  constructor(
    private tableSort: TableSortService,
  ) { }

  ngOnDestroy() {
    this.tableSort.unregister(this);
  }

  ngAfterContentInit() {
    this.tableSort.register(this);
  }

  sort(order) {
    if (this.order === order) {
      this.order = null;
    } else {
      this.order = order;
    }
    this.tableSort.sortChange({key: this.key, order: this.order});
  }
}
