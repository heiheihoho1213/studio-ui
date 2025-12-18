import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckboxGroupComponent } from './checkbox-group.component';

@Component({
  template: '<sui-checkbox-group [(ngModel)]="value"></sui-checkbox-group>',
})
class TestComponent {
  value = [];
}

describe('CheckboxGroupComponent', () => {
  let testComponent: TestComponent;
  let component: CheckboxGroupComponent;
  let fixture: ComponentFixture<TestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [ NO_ERRORS_SCHEMA ],
      imports: [ FormsModule ],
      declarations: [
        CheckboxGroupComponent,
        TestComponent,
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestComponent);
    testComponent = fixture.componentInstance;
    component = fixture.debugElement.children[0].componentInstance;
    fixture.detectChanges();
  });

  it('should add/remove items', () => {
    component.value = [];
    component.addItem('test1');
    expect(testComponent.value).toEqual(['test1']);

    component.removeItem('test1');
    expect(testComponent.value).toEqual([]);
  });
});
