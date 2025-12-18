import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import {
  CheckboxGroupComponent,
  CheckboxItemComponent,
} from '../form.module';

@Component({
  template: `
    <sui-checkbox-group>
      <sui-checkbox-item value="test"></sui-checkbox-item>
    </sui-checkbox-group>
  `,
})
class TestComponent {
}

describe('CheckboxItemComponent', () => {
  let testComponent: TestComponent;
  let fixture: ComponentFixture<TestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [ NO_ERRORS_SCHEMA ],
      imports: [ FormsModule ],
      declarations: [
        CheckboxGroupComponent,
        CheckboxItemComponent,
        TestComponent,
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestComponent);
    testComponent = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should update checkbox group value', () => {
    const checkboxItem = fixture.debugElement.query(By.css('sui-checkbox-item')).componentInstance;
    checkboxItem.checkboxGroup.value = [];
    checkboxItem.value = true;
    checkboxItem.updateCheckboxGroupValue();
    expect(checkboxItem.checkboxGroup.value).toEqual(['test']);

    checkboxItem.value = false;
    checkboxItem.updateCheckboxGroupValue();
    expect(checkboxItem.checkboxGroup.value).toEqual([]);
  });
});
