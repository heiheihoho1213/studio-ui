import { Pipe, PipeTransform } from '@angular/core';

const defaultErrorMsgs = {
  required: 'SUI.FORM.REQUIRED',
  email: 'SUI.FORM.EMAIL_INVALID_ERROR',
  minlength: 'SUI.FORM.MINLENGTH_ERROR',
  maxlength: 'SUI.FORM.MAXLENGTH_ERROR',
  suiCompel: 'SUI.FORM.CHECKBOX_COMPEL_ERROR',
};

export class ValidatorResult {
  key: string;
  value: any;
}

@Pipe({
  name: 'suiFormError',
})
export class FormErrorPipe implements PipeTransform {

  transform(result: ValidatorResult, customMsgs: Object = {}): any {
    const {key, value} = result;
    if (customMsgs[key]) {
      return customMsgs[key];
    } else if (defaultErrorMsgs[key]) {
      return defaultErrorMsgs[key];
    } else if (value) {
      return value;
    }
    return 'SUI.FORM.VALIDATION_FAILED';
  }

}
