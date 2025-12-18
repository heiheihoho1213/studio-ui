import {
  Directive,
  Component,
  Output,
  Input,
  EventEmitter,
  NO_ERRORS_SCHEMA,
} from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DropdownComponent } from './dropdown.component';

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
  template: '<sui-dropdown [visible]="visible | async" [placement]="placement"></sui-dropdown>',
})
class TestWrapperComponent {
  visible = false;
  placement = 'topRight';
}

describe('DropdownComponent', () => {
  let component: DropdownComponent;
  let testComponent: TestWrapperComponent;
  let fixture: ComponentFixture<TestWrapperComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [
        DropdownComponent,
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

  it('should show/hide', () => {
    component.show();
    expect(component.visible.getValue()).toBe(true);
    component.hide();
    expect(component.visible.getValue()).toBe(false);

    component.show();
    expect(component.visible.getValue()).toBe(true);
    component.clickDropdown(new Event('click'));
    expect(component.visible.getValue()).toBe(false);
  });
});
