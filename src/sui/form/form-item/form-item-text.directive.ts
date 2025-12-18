import { Directive, HostBinding } from '@angular/core';

@Directive({
  selector: '[suiFormItemText]',
})
export class FormItemTextDirective {
  @HostBinding('class.sui-form-item-text') hostClass = true;

  constructor() { }

}
