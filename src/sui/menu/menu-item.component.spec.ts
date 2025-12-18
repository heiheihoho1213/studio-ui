import {
  Component,
  Output,
  Input,
  EventEmitter,
  NO_ERRORS_SCHEMA,
} from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Subject } from 'rxjs';

import { MenuComponent, MenuItemComponent } from './menu.module';

@Component({
  selector: 'sui-menu',
  template: '<ng-content></ng-content>',
  providers: [
    {
      provide: MenuComponent,
      useClass: MenuComponentStub,
    },
  ],
})
// tslint:disable-next-line
class MenuComponentStub {
  visible = new Subject();
  closed = new Subject();
  setOverlayOrigin() {}
  addItem() {}
  removeItem() {}
}

@Component({
  template: `
    <sui-menu>
      <sui-menu-item>Ground</sui-menu-item>
    </sui-menu>
  `,
})
class TestWrapperComponent {}

describe('MenuItemComponent', () => {
  let component: MenuItemComponent;
  let testComponent: TestWrapperComponent;
  let fixture: ComponentFixture<TestWrapperComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [
        MenuComponentStub,
        MenuItemComponent,
        TestWrapperComponent,
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestWrapperComponent);
    testComponent = fixture.componentInstance;
    component = fixture.debugElement.query(By.directive(MenuItemComponent)).componentInstance;
    fixture.detectChanges();
  });

  it('should handler hover', () => {
    spyOn(component.hovered, 'next');

    const menuItem: Element = fixture.debugElement.query(By.css('sui-menu-item')).nativeElement;
    menuItem.dispatchEvent(new Event('mouseenter'));
    expect(component.hovered.next).toHaveBeenCalledWith(component);
  });
});
