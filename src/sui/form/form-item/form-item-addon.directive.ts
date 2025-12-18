import { Directive, HostBinding } from '@angular/core';

@Directive({
  selector: '[suiFormItemAddon]',
})
export class FormItemAddonDirective {
  @HostBinding('class.sui-form-item-addon') true;

  constructor() { }

}
