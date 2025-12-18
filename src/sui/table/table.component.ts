import {
  Component,
  HostBinding,
  HostListener,
  Input,
  Output,
  EventEmitter,
  ContentChild,
  TemplateRef,
  OnInit,
} from '@angular/core';
import get from 'lodash-es/get';

import { Pagination } from '../pagination/pagination.module';
import { TableFlexService } from './table-service/table-flex.service';
import { TableResizeService } from './table-service/table-resize.service';
import { TableSortService, SortOrder } from './table-service/table-sort.service';

@Component({
  selector: 'sui-table',
  templateUrl: './table.component.html',
  providers: [
    TableFlexService,
    TableResizeService,
    TableSortService,
  ],
})
export class TableComponent implements OnInit {
  @HostBinding('class.sui-table') hostClass = true;

  /** 标识当前表格是否处于loading状态 */
  @HostBinding('class.loading') get loadingClass() {
    return this.loading;
  }

  /** 标识当前表格是否处于无数据状态 */
  @HostBinding('class.empty') get emptyClass() {
    return this.empty;
  }

  @ContentChild(TemplateRef) tableTemplate: TemplateRef<void>;

  @Input() set suiTableFlex(flex: Array<number | string>) {
    this.tableFlex.flexSubject.next(flex);
  }

  @Input() set suiTableWidth(width: Array<number | string>) {
    this.tableResize.widthSubject.next(width);
  }

  @Input() loading = false;
  @Input() hasPagination = true;
  @Input() paginationShowSize = true;
  @Input() paginationShowGoto = true;
  @Input() externalSort = false;

  @Input() set suiTableSizes(value: number[]) {
    if (value && value.length > 0) {
      this.sizes = value;
      this.pagination.size = value[0];
      if (this.hasPagination) {
        this.paginateData();
      }
    }
  }

  private _suiTableData = [];
  @Input()
  set suiTableData(value) {
    this._suiTableData = value || [];
    this.rawData = this.suiTableData.slice();

    if (this.sortOrder) {
      this.doSort(this.sortOrder);
    }

    if (this.hasPagination) {
      this.pagination.total = this.rawData.length;
      this.paginateData();
    } else {
      this.renderedData = this.rawData.slice();
    }
  }

  @Output() widthChange = new EventEmitter();
  @Output() sortChange = new EventEmitter();

  get suiTableData() {
    return this._suiTableData;
  }

  get empty() {
    return this.suiTableData.length === 0;
  }

  rawData = [];
  renderedData = [];
  sortOrder: SortOrder;
  sizes = [10, 20];
  pagination: Pagination = {
    size: this.sizes[0],
    page: 1,
    total: 0,
  };

  @HostListener('window:resize')
  onWindowResizing() {
    this.tableResize.resetWidth();
    this.tableFlex.resetFlex();
  }

  constructor(
    public tableFlex: TableFlexService,
    public tableResize: TableResizeService,
    public tableSort: TableSortService,
  ) { }

  ngOnInit() {
    this.tableSort.sortOrderChange
    .subscribe((sortOrder: SortOrder) => {
      this.sortOrder = sortOrder;
      this.doSort(sortOrder);
      this.sortChange.emit(sortOrder);

      if (this.hasPagination) {
        this.paginateData();
      }
    });

    this.tableResize.widthChange.subscribe((width) => {
      this.widthChange.emit(width);
    });
  }

  paginateData() {
    let offset = (this.pagination.page - 1) * this.pagination.size;
    if (offset >= this.pagination.total) {
      this.pagination.page = 1;
      offset = 0;
    }
    this.renderedData = this.rawData.slice(offset, offset + this.pagination.size);
    this.pagination = {...this.pagination}; // force reset pagination
  }

  onPaginationChange(pagination: Pagination) {
    this.pagination = pagination;
    this.paginateData();
  }

  doSort(sortOrder: SortOrder) {
    if (sortOrder.order && !this.externalSort) {
      this.rawData = this.suiTableData.slice().sort((a, b) => {
        const x = sortOrder.order === 'asc' ? get(a, sortOrder.key) : get(b, sortOrder.key);
        const y = sortOrder.order === 'asc' ? get(b, sortOrder.key) : get(a, sortOrder.key);
        if (x > y) {
          return 1;
        } else if (x < y) {
          return -1;
        }
        return 0;
      });
    } else {
      this.rawData = this.suiTableData.slice();
    }
  }
}
