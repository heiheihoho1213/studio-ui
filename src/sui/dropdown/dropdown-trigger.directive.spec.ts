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

import { DropdownTriggerDirective } from './dropdown-trigger.directive';

@Component({
  selector: 'sui-dropdown',
  template: '',
})
class DropdownComponent {
  visible = new Subject();

  setOverlayOrigin() {}
  show() {}
}

@Component({
  template: `
    <button [suiDropdownTrigger]="suiDropdown"></button>
    <sui-dropdown #suiDropdown></sui-dropdown>
  `,
})
class TestWrapperComponent {}

describe('DropdownTriggerDirective', () => {
  let component: DropdownComponent;
  let testComponent: TestWrapperComponent;
  let fixture: ComponentFixture<TestWrapperComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [
        DropdownComponent,
        DropdownTriggerDirective,
        TestWrapperComponent,
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestWrapperComponent);
    testComponent = fixture.componentInstance;
    component = fixture.debugElement.query(By.directive(DropdownComponent)).componentInstance;
    fixture.detectChanges();
  });

  it('should append open class', () => {
    const button: Element = fixture.debugElement.query(By.css('button')).nativeElement;
    expect(button.classList.contains('sui-dropdown-open')).toBeFalsy();

    component.visible.next(true);
    fixture.detectChanges();
    expect(button.classList.contains('sui-dropdown-open')).toBeTruthy();
  });

  it('should show on click', () => {
    spyOn(component, 'show');
    const button: Element = fixture.debugElement.query(By.css('button')).nativeElement;

    button.dispatchEvent(new Event('click'));
    expect(component.show).toHaveBeenCalled();
  });
});
