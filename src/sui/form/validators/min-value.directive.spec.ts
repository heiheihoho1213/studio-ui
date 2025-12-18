import { Component } from '@angular/core';
import { async, ComponentFixture, TestBed, inject } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { FormsModule, FormControl } from '@angular/forms';

import { SuiTranslateService } from '../../i18n/i18n.module';
import { MinValueValidatorDirective } from './min-value.directive';

@Component({
  template: `
    <form>
      <input name="test" suiMinValue="10" ngModel>
    </form>
  `,
})
class TestComponent {
  value = 5;
}

describe('MinValueValidatorDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let element: HTMLElement;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [
        TestComponent,
        MinValueValidatorDirective,
      ],
      providers: [
        {
          provide: SuiTranslateService,
          useValue: {
            translateKey(key) {
              return key;
            },
          },
        },
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    element = fixture.debugElement.nativeElement;
    fixture.detectChanges();
  });

  it('should validate', inject([SuiTranslateService], (service: SuiTranslateService) => {
    const minDirective = new MinValueValidatorDirective(service);
    expect(minDirective.validate(new FormControl(123))).toEqual(null);

    minDirective.suiMinValue = 10;
    expect(minDirective.validate(new FormControl(123))).toEqual(null);
    expect(minDirective.validate(new FormControl(1))).toEqual({
      suiMinValue: 'SUI.FORM.INPUT_MIN_VALUE_ERROR 10',
    });
  }));
});
