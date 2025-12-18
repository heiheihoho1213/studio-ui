import {
  Component,
  Output,
  Input,
  EventEmitter,
  NO_ERRORS_SCHEMA,
} from '@angular/core';
import { async, ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Subject } from 'rxjs';

import { PopoverTriggerDirective } from './popover-trigger.directive';

@Component({
  selector: 'sui-popover',
  template: '',
})
class PopoverComponent {
  visible = new Subject();
  @Input() trigger = 'hover';
  hovered = false;
  setOverlayOrigin() {}
  show() {}
  hide() {}
}

@Component({
  template: `
    <button [suiPopoverTrigger]="suiPopover"></button>
    <sui-popover #suiPopover [trigger]="trigger"></sui-popover>
  `,
})
class TestWrapperComponent {
  trigger = 'hover';
}

@Component({
  template: `
    <button [suiPopoverTrigger]="suiPopover"></button>
    <sui-popover #suiPopover [trigger]="trigger"></sui-popover>
  `,
})
class TestWrapperClickComponent {
  trigger = 'click';
}


describe('PopoverTriggerDirective', () => {
  let component: PopoverComponent;
  let fixture: ComponentFixture<TestWrapperComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [
        PopoverComponent,
        PopoverTriggerDirective,
        TestWrapperComponent,
        TestWrapperClickComponent,
      ],
    })
    .compileComponents();
  }));

  it('should append open class', () => {
    fixture = TestBed.createComponent(TestWrapperComponent);
    component = fixture.debugElement.query(By.directive(PopoverComponent)).componentInstance;
    fixture.detectChanges();

    const button: Element = fixture.debugElement.query(By.css('button')).nativeElement;
    expect(button.classList.contains('sui-popover-open')).toBeFalsy();

    component.visible.next(true);
    fixture.detectChanges();
    expect(button.classList.contains('sui-popover-open')).toBeTruthy();
  });

  it('should show/hide in hover mode', fakeAsync(() => {
    fixture = TestBed.createComponent(TestWrapperComponent);
    component = fixture.debugElement.query(By.directive(PopoverComponent)).componentInstance;
    fixture.detectChanges();

    spyOn(component, 'show');
    spyOn(component, 'hide');
    const button: Element = fixture.debugElement.query(By.css('button')).nativeElement;

    button.dispatchEvent(new Event('mouseenter'));
    expect(component.show).toHaveBeenCalled();

    button.dispatchEvent(new Event('mouseleave'));
    tick(200);
    expect(component.hide).toHaveBeenCalled();
  }));

  it('should show in click mode', () => {
    fixture = TestBed.createComponent(TestWrapperClickComponent);
    component = fixture.debugElement.query(By.directive(PopoverComponent)).componentInstance;
    fixture.detectChanges();

    spyOn(component, 'show');
    const button: Element = fixture.debugElement.query(By.css('button')).nativeElement;
    button.dispatchEvent(new Event('click'));
    expect(component.show).toHaveBeenCalled();
  });

});
