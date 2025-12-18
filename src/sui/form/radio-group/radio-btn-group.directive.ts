import { Directive, HostBinding } from '@angular/core';

@Directive({
  selector: '[suiRadioBtnGroup]',
})
export class RadioBtnGroupDirective {
  @HostBinding('class.sui-radio-btn-group') hostClass = true;

  constructor() { }

}
