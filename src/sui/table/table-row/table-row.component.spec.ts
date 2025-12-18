import { NO_ERRORS_SCHEMA, Component } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';

import { TableRowComponent } from './table-row.component';
import { TableComponent } from '../table.component';
import { TableFlexService } from '../table-service/table-flex.service';
import { TableResizeService } from '../table-service/table-resize.service';

class TableResizeServiceStub {
  registerRow() {}
  unregisterRow() {}
}

@Component({
  template: `
    <sui-table-row>
      <div title="custom">{{ datum.id }}</div>
      <div>{{ datum.name }}</div>
    </sui-table-row>
  `,
})
class TestComponent {
  datum = { id: 1, name: 'test'};
}

describe('TableRowComponent', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [ NO_ERRORS_SCHEMA ],
      imports: [FormsModule],
      declarations: [
        TableRowComponent,
        TestComponent,
      ],
      providers: [
        TableComponent,
        TableFlexService,
        {
          provide: TableResizeService,
          useClass: TableResizeServiceStub,
        },
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
