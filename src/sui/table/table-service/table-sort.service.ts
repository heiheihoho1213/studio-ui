import { Injectable } from '@angular/core';
import { Subject ,  Observable } from 'rxjs';

import { TableSortComponent } from '../table-sort/table-sort.component';

export class SortOrder {
  key: string;
  order: 'asc' | 'desc';
}

@Injectable()
export class TableSortService {
  sortComponents: TableSortComponent[] = [];
  sortOrderSubject = new Subject<SortOrder>();
  sortOrderChange = this.sortOrderSubject.asObservable();

  constructor() {}

  register(component: TableSortComponent) {
    this.sortComponents.push(component);
  }

  unregister(component: TableSortComponent) {
    const idx = this.sortComponents.indexOf(component);
    this.sortComponents.splice(idx, 1);
  }

  sortChange(sortOrder: SortOrder) {
    this.sortComponents.forEach((component) => {
      if (component.key !== sortOrder.key) {
        component.order = null;
      }
    });

    this.sortOrderSubject.next(sortOrder);
  }

  resetSort() {
    this.sortComponents.forEach((component) => {
      component.order = null;
    });
  }
}
