import {
  Directive,
  Component,
  Output,
  Input,
  EventEmitter,
  NO_ERRORS_SCHEMA,
} from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { CdkOverlayOrigin } from '@angular/cdk/overlay';

import { PopoverComponent } from './popover.component';

@Directive({
  // tslint:disable-next-line
  selector: '[cdkConnectedOverlay]',
})
class CdkConnectedOverlayDirective {
  @Output() detach = new EventEmitter();
  @Output() positionChange = new EventEmitter();
  @Output() backdropClick = new EventEmitter();
  @Input() cdkConnectedOverlayOrigin: any;
  @Input() cdkConnectedOverlayHasBackdrop: any;
  @Input() cdkConnectedOverlayPositions: any;
  @Input() cdkConnectedOverlayOpen: any;
}

@Component({
  template: '<sui-popover [visible]="visible | async" [placement]="placement" [trigger]="trigger"></sui-popover>',
})
class TestWrapperComponent {
  visible = false;
  placement = 'top';
  trigger = 'hover';
}

describe('PopoverComponent', () => {
  let component: PopoverComponent;
  let testComponent: TestWrapperComponent;
  let fixture: ComponentFixture<TestWrapperComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [
        PopoverComponent,
        CdkConnectedOverlayDirective,
        TestWrapperComponent,
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestWrapperComponent);
    testComponent = fixture.componentInstance;
    component = fixture.debugElement.children[0].componentInstance;
    fixture.detectChanges();
  });

  it('should set trigger source', () => {
    testComponent.trigger = 'hover';
    fixture.detectChanges();
    expect(component.trigger).toBe('hover');
    expect(component.hasBackdrop).toBe(false);

    testComponent.trigger = 'click';
    fixture.detectChanges();
    expect(component.trigger).toBe('click');
    expect(component.hasBackdrop).toBe(true);
  });

  it('should show/hide', () => {
    component.show();
    expect(component.visible.getValue()).toBe(true);
    component.hide();
    expect(component.visible.getValue()).toBe(false);
  });

  it('should set origin', () => {
    const origin = new CdkOverlayOrigin(null);
    component.setOverlayOrigin(origin);
    expect(component.overlayOrigin).toEqual(origin);
  });

  it('should enter/leave float', () => {
    component.mouseenterFloat();
    expect(component.hovered).toEqual(true);

    component.mouseleaveFloat();
    expect(component.hovered).toEqual(false);
  });
});

