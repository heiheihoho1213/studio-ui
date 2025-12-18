import { Directive, Input } from '@angular/core';
import { NG_VALIDATORS, AbstractControl, Validator } from '@angular/forms';
import { SuiTranslateService } from '../../i18n/translate.service';

@Directive({
  selector: '[suiMinValue]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: MinValueValidatorDirective,
      multi: true,
    },
  ],
})
export class MinValueValidatorDirective implements Validator {
  private minValue: number;

  constructor(private translate: SuiTranslateService) { }

  @Input() set suiMinValue(value) {
    this.minValue = +value;
  }

  validate(control: AbstractControl): {[validator: string]: string | boolean} {
    const value = +control.value;

    if (this.isNotNumber(value) || this.isNotNumber(this.minValue)) {
      return null;
    }

    if (value >= this.minValue) {
      return null;
    }

    return { suiMinValue: `${this.translate.translateKey('SUI.FORM.INPUT_MIN_VALUE_ERROR')} ${this.minValue}` };
  }

  private isNotNumber(value) {
    return [undefined, null].indexOf(value) > -1 || isNaN(value) || !isFinite(value);
  }
}
