import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TableResizeService } from '../table-service/table-resize.service';
import { TableResizeComponent } from './table-resize.component';

class TableResizeServiceStub {
  resize() {}
}

describe('TableResizeComponent', () => {
  let component: TableResizeComponent;
  let fixture: ComponentFixture<TableResizeComponent>;
  let service: TableResizeService;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TableResizeComponent ],
      providers: [
        {
          provide: TableResizeService,
          useClass: TableResizeServiceStub,
        },
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    service = TestBed.inject(TableResizeService);

    fixture = TestBed.createComponent(TableResizeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should add listener', () => {
    spyOn(component, 'addResizeListener');
    const mousedown = new MouseEvent('mousedown', {clientX: 10, clientY: 10});
    const hostElement = fixture.debugElement.nativeElement;

    hostElement.dispatchEvent(mousedown);
    expect(component.addResizeListener).toHaveBeenCalled();
  });

  it('should handle mousemove event', () => {
    spyOn(service, 'resize');
    component.resizing = true;
    component.addResizeListener();

    const mousemove = new MouseEvent('mousemove', {clientX: 15, clientY: 10});
    const hostElement = fixture.debugElement.nativeElement;

    document.dispatchEvent(mousemove);
    expect(service.resize).toHaveBeenCalled();
    expect(component.fromX).toEqual(15);
  });

  it('should handle mouseup event', () => {
    spyOn(service, 'resize');
    component.resizing = true;
    component.addResizeListener();

    const mouseup = new MouseEvent('mouseup', {clientX: 20, clientY: 10});
    const hostElement = fixture.debugElement.nativeElement;

    document.dispatchEvent(mouseup);
    expect(service.resize).toHaveBeenCalled();
    expect(component.resizing).toEqual(false);
  });
});
