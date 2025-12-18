import { NO_ERRORS_SCHEMA, Component } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';

import { TableSortService } from '../table-service/table-sort.service';
import { TableSortComponent } from './table-sort.component';
import { TableComponent } from '../table.component';

class TableSortServiceStub {
  register() {}
  unregister() {}
  sortChange() {}
}

@Component({
  template: `
    <sui-table-sort key="test">
    </sui-table-sort>
  `,
})
class TestComponent {}

describe('TableSortComponent', () => {
  let component: TableSortComponent;
  let testComponent: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let service: TableSortService;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [ NO_ERRORS_SCHEMA ],
      imports: [FormsModule],
      declarations: [
        TableSortComponent,
        TestComponent,
      ],
      providers: [
        TableComponent,
        {
          provide: TableSortService,
          useClass: TableSortServiceStub,
        },
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    service = TestBed.inject(TableSortService);
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.debugElement.children[0].componentInstance;
    testComponent = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component.key).toEqual('test');
  });

  it('should set sort order', () => {
    spyOn(service, 'sortChange');
    component.sort('desc');
    expect(component.order).toEqual('desc');
    expect(service.sortChange).toHaveBeenCalledWith({key: 'test', order: 'desc'});

    component.sort('desc');
    expect(component.order).toEqual(null);
  });
});
