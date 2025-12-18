import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RadioGroupComponent } from './radio-group.component';

@Component({
  template: '<sui-radio-group [disabled]="true" [(ngModel)]="value"></sui-radio-group>',
})
class TestComponent {
  value = 'demo';
}

describe('RadioGroupComponent', () => {
  let testComponent: TestComponent;
  let component: RadioGroupComponent;
  let fixture: ComponentFixture<TestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [
        RadioGroupComponent,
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

  it('should set disable state', () => {
    expect(component.disabled).toEqual(true);
  });

  it('should set value', () => {
    component.value = 'test';
    expect(testComponent.value).toEqual('test');
  });
});
