import { Directive, Input, HostBinding } from '@angular/core';

@Directive({
  selector: '[suiForm]',
})
export class FormDirective {
  @Input() labelFlex: number;
  @Input() inputFlex: number;
  @HostBinding('class.sui-form') true;
}
