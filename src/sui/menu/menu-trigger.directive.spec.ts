import {
  Component,
  NO_ERRORS_SCHEMA,
} from '@angular/core';
import { async, ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { of as observableOf, Subject } from 'rxjs';

import {
  MenuTriggerDirective,
  MenuComponent,
  MenuItemComponent,
} from './menu.module';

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
  show() {}
  hide() {}
  hovered() {
    return observableOf();
  }
}

@Component({
  selector: 'sui-menu-item',
  template: '<ng-content></ng-content>',
  providers: [
    {
      provide: MenuItemComponent,
      useClass: MenuItemComponentStub,
    },
  ],
})
// tslint:disable-next-line
class MenuItemComponentStub {

}

@Component({
  template: `
    <button [suiMenuTrigger]="suiMenu"></button>
    <sui-menu #suiMenu>
      <sui-menu-item [suiMenuTrigger]="submenu">Submenu</sui-menu-item>
    </sui-menu>

    <sui-menu #submenu></sui-menu>
  `,
})
class TestWrapperComponent {}

describe('MenuTriggerDirective', () => {
  let component: MenuComponent;
  let testComponent: TestWrapperComponent;
  let fixture: ComponentFixture<TestWrapperComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        MenuComponentStub,
        MenuItemComponentStub,
        MenuTriggerDirective,
        TestWrapperComponent,
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestWrapperComponent);
    testComponent = fixture.componentInstance;
    component = fixture.debugElement.query(By.directive(MenuComponent)).componentInstance;
    fixture.detectChanges();
  });

  it('should append open class', () => {
    const button: Element = fixture.debugElement.query(By.css('button')).nativeElement;
    expect(button.classList.contains('sui-menu-open')).toBeFalsy();

    component.visible.next(true);
    fixture.detectChanges();
    expect(button.classList.contains('sui-menu-open')).toBeTruthy();
  });

  it('should handle click', fakeAsync(() => {
    const button: Element = fixture.debugElement.query(By.css('button')).nativeElement;

    button.dispatchEvent(new Event('click'));
    tick();
    fixture.detectChanges();
    expect(button.classList.contains('sui-menu-open')).toBeTruthy();

    button.dispatchEvent(new Event('click'));
    tick();
    fixture.detectChanges();
    expect(button.classList.contains('sui-menu-open')).toBeFalsy();
  }));
});
