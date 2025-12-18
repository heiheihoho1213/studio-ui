import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { By } from '@angular/platform-browser';
import { OverlayModule } from '@angular/cdk/overlay';

import { TooltipDirective, TooltipComponent, TooltipModule } from './tooltip.module';

@Component({
  template: `
    <div suiTooltip="tooltip"></div>
  `,
})
class TestWrapperComponent {
}

describe('TooltipDirective', () => {
  let directive: TooltipDirective;
  let fixture: ComponentFixture<TestWrapperComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [
        BrowserAnimationsModule,
        OverlayModule,
        TooltipModule,
      ],
      declarations: [
        TestWrapperComponent,
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestWrapperComponent);
    directive = fixture.debugElement.query(By.directive(TooltipDirective)).injector.get(TooltipDirective);
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('should show/hide tooltip', fakeAsync(() => {
    const element: Element = fixture.debugElement.query(By.css('div')).nativeElement;

    element.dispatchEvent(new Event('mouseenter'));
    tick();
    fixture.detectChanges();
    expect(directive.tooltipInstance.visibility).toEqual('visible');

    element.dispatchEvent(new Event('mouseleave'));
    tick();
    fixture.detectChanges();
    expect(directive.tooltipInstance.visibility).toEqual('hidden');
  }));

  it('should set class', fakeAsync(() => {
    const element: Element = fixture.debugElement.query(By.css('div')).nativeElement;

    element.dispatchEvent(new Event('mouseenter'));
    tick();
    fixture.detectChanges();
    expect(directive.tooltipInstance.visibility).toEqual('visible');

    directive.tooltipClass = 'customClass';
    expect(directive.tooltipInstance.tooltipClass).toEqual('customClass');
  }));

  it('should set message', fakeAsync(() => {
    const element: Element = fixture.debugElement.query(By.css('div')).nativeElement;

    element.dispatchEvent(new Event('mouseenter'));
    tick();
    fixture.detectChanges();
    expect(directive.tooltipInstance.visibility).toEqual('visible');

    directive.message = 'customMessage';
    expect(directive.tooltipInstance.message).toEqual('customMessage');

    directive.message = '';
    tick();
    fixture.detectChanges();
    expect(directive.tooltipInstance.visibility).toEqual('hidden');
  }));

  it('should set placement', fakeAsync(() => {
    const element: Element = fixture.debugElement.query(By.css('div')).nativeElement;

    element.dispatchEvent(new Event('mouseenter'));
    tick();
    fixture.detectChanges();
    expect(directive.tooltipInstance.visibility).toEqual('visible');

    directive.placement = 'bottom';
    tick();
    fixture.detectChanges();
    expect(directive.tooltipInstance).toEqual(null);
  }));
});
