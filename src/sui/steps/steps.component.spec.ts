import { Component } from '@angular/core';
import { async, ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';

import { StepsComponent, StepItemComponent } from './steps.module';

@Component({
  template:
    `<sui-steps>
      <sui-step-item>1</sui-step-item>
      <sui-step-item>2</sui-step-item>
      <sui-step-item>3</sui-step-item>
    </sui-steps>`,
})
class TestWrapperComponent {
}

describe('StepItemComponent', () => {
  let component: StepsComponent;
  let testComponent: TestWrapperComponent;
  let fixture: ComponentFixture<TestWrapperComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        StepsComponent,
        StepItemComponent,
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

  it('should set step', fakeAsync(() => {
    component.current = 1;
    tick();
    expect(component.steps.toArray()[1].active).toEqual(true);
  }));
});
