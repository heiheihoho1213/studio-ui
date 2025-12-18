import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nModule } from '../i18n/i18n.module';
import { IconModule } from '../icon/icon.module';
import { PaginationModule } from '../pagination/pagination.module';

import { TableComponent } from './table.component';
import { TableHeadComponent } from './table-head/table-head.component';
import { TableRowComponent } from './table-row/table-row.component';
import { TableResizeComponent } from './table-resize/table-resize.component';
import { TableSortComponent } from './table-sort/table-sort.component';

export * from './table.component';
export * from './table-head/table-head.component';
export * from './table-row/table-row.component';
export * from './table-resize/table-resize.component';
export * from './table-sort/table-sort.component';

@NgModule({
  imports: [
    CommonModule,
    I18nModule,
    IconModule,
    PaginationModule,
  ],
  declarations: [
    TableComponent,
    TableHeadComponent,
    TableResizeComponent,
    TableRowComponent,
    TableSortComponent,
  ],
  exports: [
    TableComponent,
    TableHeadComponent,
    TableResizeComponent,
    TableRowComponent,
    TableSortComponent,
  ],
})
export class TableModule { }
