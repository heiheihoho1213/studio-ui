import {
  Directive,
  Component,
  Output,
  Input,
  EventEmitter,
  NO_ERRORS_SCHEMA,
} from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { of as observableOf } from 'rxjs';

import { DEFAULT_MENU_POSITIONS } from '../shared/shared';
import { MenuComponent, MenuItemComponent } from './menu.module';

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
  template: '<sui-menu [visible]="visible | async" [placement]="placement"></sui-menu>',
})
class TestWrapperComponent {
  visible = observableOf(true);
  placement = 'topRight';
}

describe('MenuComponent', () => {
  let component: MenuComponent;
  let testComponent: TestWrapperComponent;
  let fixture: ComponentFixture<TestWrapperComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [
        MenuComponent,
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

  it('should add/remove item', () => {
    const menuItem = new MenuItemComponent(component);
    expect(component.items.length).toEqual(1);

    menuItem.ngOnDestroy();
    expect(component.items.length).toEqual(0);
  });

  it('should set submenu position', () => {
    component.setSubMenuPosition();
    expect(component.positions).toEqual(DEFAULT_MENU_POSITIONS);
    expect(component.direction).toEqual('right');
  });

  it('should handle menu click', () => {
    spyOn(component, 'hide');

    const clickEvent = new MouseEvent('click');
    component.clickMenu(clickEvent);
    expect(component.hide).toHaveBeenCalled();
  });
});
