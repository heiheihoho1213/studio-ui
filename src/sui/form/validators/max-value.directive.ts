import { Directive, Input } from '@angular/core';
import { NG_VALIDATORS, AbstractControl, Validator } from '@angular/forms';
import { SuiTranslateService } from '../../i18n/translate.service';

@Directive({
  selector: '[suiMaxValue]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: MaxValueValidatorDirective,
      multi: true,
    },
  ],
})
export class MaxValueValidatorDirective implements Validator {
  private maxValue: number;

  constructor(private translate: SuiTranslateService) { }

  @Input() set suiMaxValue(value) {
    this.maxValue = +value;
  }

  validate(control: AbstractControl): {[validator: string]: string | boolean} {
    const value = +control.value;

    if (this.isNotNumber(value) || this.isNotNumber(this.maxValue)) {
      return null;
    }

    if (value <= this.maxValue) {
      return null;
    }

    return { suiMaxValue: `${this.translate.translateKey('SUI.FORM.INPUT_MAX_VALUE_ERROR')} ${this.maxValue}` };
  }

  private isNotNumber(value) {
    return [undefined, null].indexOf(value) > -1 || isNaN(value) || !isFinite(value);
  }
}
