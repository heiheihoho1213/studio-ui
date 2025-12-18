import { TestBed, inject } from '@angular/core/testing';

import { TableSortComponent } from '../table-sort/table-sort.component';
import { TableSortService } from './table-sort.service';

describe('TableFlexService', () => {
  const element: HTMLElement = document.createElement('div');

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TableSortService],
    });
  });

  it('should register/unregister', inject([TableSortService], (service: TableSortService) => {
    const sort = new TableSortComponent(service);
    service.register(sort);
    expect(service.sortComponents.length).toEqual(1);

    service.unregister(sort);
    expect(service.sortComponents.length).toEqual(0);
  }));

  it('should change sort order', inject([TableSortService], (service: TableSortService) => {
    const sort1 = new TableSortComponent(service);
    sort1.key = 'sort1';
    const sort2 = new TableSortComponent(service);
    sort2.key = 'sort2';
    service.register(sort1);
    service.register(sort2);

    sort1.order = 'asc';
    service.sortChange({key: 'sort2', order: 'desc'});
    expect(sort1.order).toEqual(null);
  }));

  it('should reset sort order', inject([TableSortService], (service: TableSortService) => {
    const sort1 = new TableSortComponent(service);
    sort1.key = 'sort1';
    service.register(sort1);
    sort1.order = 'asc';

    service.resetSort();
    expect(sort1.order).toEqual(null);
  }));
});
