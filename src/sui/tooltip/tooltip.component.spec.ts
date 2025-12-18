import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { TooltipComponent } from './tooltip.component';

describe('TooltipComponent', () => {
  let component: TooltipComponent;
  let fixture: ComponentFixture<TooltipComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [BrowserAnimationsModule],
      declarations: [ TooltipComponent ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TooltipComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    component.show('top');
    component.setTransformOrigin({originY: 'top'} as any);
    expect(component.transformOrigin).toEqual('bottom');
    component.setTransformOrigin({originY: 'bottom'} as any);
    expect(component.transformOrigin).toEqual('top');
    component.setTransformOrigin({originY: 'start'} as any);
    expect(component.transformOrigin).toEqual('right');
    component.setTransformOrigin({originY: 'end'} as any);
    expect(component.transformOrigin).toEqual('left');
  });
});
