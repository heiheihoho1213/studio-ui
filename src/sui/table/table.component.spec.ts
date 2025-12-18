import { NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TranslatePipeStub } from '../../mock';

import { TableComponent } from './table.component';

describe('TableComponent', () => {
  let component: TableComponent;
  let fixture: ComponentFixture<TableComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [
        TableComponent,
        TranslatePipeStub,
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should set classes', () => {
    const element: Element = fixture.nativeElement;
    expect(element.classList.contains('sui-table')).toBeTruthy();
    expect(element.classList.contains('empty')).toBeTruthy();

    component.loading = true;
    fixture.detectChanges();
    expect(element.classList.contains('loading')).toBeTruthy();
  });

  it('should set flex', () => {
    spyOn(component.tableFlex.flexSubject, 'next');
    component.suiTableFlex = [1, 2];
    expect(component.tableFlex.flexSubject.next).toHaveBeenCalledWith([1, 2]);
  });

  it('should set sizes', () => {
    component.suiTableSizes = [5, 10];
    expect(component.sizes).toEqual([5, 10]);
    expect(component.pagination.size).toEqual(5);
  });

  it('should set data', () => {
    spyOn(component, 'doSort');

    component.sortOrder = {key: 'id', order: 'asc'};
    component.suiTableData = [{id: 1}, {id: 2}];
    expect(component.pagination.total).toEqual(2);
    expect(component.doSort).toHaveBeenCalled();
    expect(component.renderedData).toEqual([{id: 1}, {id: 2}]);
  });

  it('on pagination change', () => {
    spyOn(component, 'paginateData');
    const newPagination = {
      page: 1,
      size: 10,
      total: 10,
    };

    component.onPaginationChange(newPagination);
    expect(component.pagination).toEqual(newPagination);
    expect(component.paginateData).toHaveBeenCalled();
  });

  it('on sort order change', () => {
    component.suiTableData = [{test: 1}, {test: 3}, {test: 2}, {test: 2}];
    component.tableSort.sortOrderSubject.next({key: 'test', order: 'asc'});
    expect(component.renderedData).toEqual([{test: 1}, {test: 2}, {test: 2}, {test: 3}]);

    component.tableSort.sortOrderSubject.next({key: 'test', order: 'desc'});
    expect(component.renderedData).toEqual([{test: 3}, {test: 2}, {test: 2}, {test: 1}]);

    component.tableSort.sortOrderSubject.next({key: 'test', order: null});
    expect(component.renderedData).toEqual([{test: 1}, {test: 3}, {test: 2}, {test: 2}]);
  });
});
