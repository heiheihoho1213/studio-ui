import { async, ComponentFixture, TestBed, inject } from '@angular/core/testing';
import { FormControl } from '@angular/forms';

import { SuiTranslateService } from '../../i18n/i18n.module';
import { CompelValidatorDirective } from './compel.directive';

describe('CompelValidatorDirective', () => {
  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        CompelValidatorDirective,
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

  it('should create an instance', inject([SuiTranslateService], (service: SuiTranslateService) => {
    const directive = new CompelValidatorDirective(service);
    expect(directive).toBeTruthy();

    expect(directive.validate(new FormControl(true))).toEqual(null);
    expect(directive.validate(new FormControl(false))).toEqual({ suiCompel: 'CHECKBOX_COMPEL_ERROR' });
  }));
});
