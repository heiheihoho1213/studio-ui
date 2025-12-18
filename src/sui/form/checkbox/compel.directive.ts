import { Directive } from '@angular/core';
import { NG_VALIDATORS, AbstractControl, Validator } from '@angular/forms';

import { SuiTranslateService } from '../../i18n/i18n.module';

@Directive({
  selector: '[ngModel][suiCompel]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: CompelValidatorDirective,
      multi: true,
    },
  ],
})
export class CompelValidatorDirective implements Validator {

  constructor(
    private translate: SuiTranslateService,
  ) {}

  validate(control: AbstractControl): {[validator: string]: string | boolean} {
    const value = control.value;
    if (value === true) {
      return null;
    }
    return { suiCompel: this.translate.translateKey('CHECKBOX_COMPEL_ERROR') };
  }

}
