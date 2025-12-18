import { Component } from '@angular/core';
import { async, ComponentFixture, TestBed, inject } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { FormsModule, FormControl } from '@angular/forms';

import { SuiTranslateService } from '../../i18n/i18n.module';
import { MaxValueValidatorDirective } from './max-value.directive';

@Component({
  template: `
    <form>
      <input name="test" suiMaxValue="10" ngModel>
    </form>
  `,
})
class TestComponent {
  value = 5;
}

describe('MaxValueValidatorDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let element: HTMLElement;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [
        TestComponent,
        MaxValueValidatorDirective,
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
    const maxDirective = new MaxValueValidatorDirective(service);
    expect(maxDirective.validate(new FormControl(123))).toEqual(null);

    maxDirective.suiMaxValue = 10;
    expect(maxDirective.validate(new FormControl(1))).toEqual(null);
    expect(maxDirective.validate(new FormControl(123))).toEqual({
      suiMaxValue: 'SUI.FORM.INPUT_MAX_VALUE_ERROR 10',
    });
  }));
});
