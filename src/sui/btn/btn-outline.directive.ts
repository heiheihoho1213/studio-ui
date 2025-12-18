import { Directive, HostBinding, Input } from '@angular/core';

@Directive({
  selector: '[suiBtnOutline]',
})
export class BtnOutlineDirective {
  @HostBinding('class.sui-btn-outline') hostClass = true;
  @Input() set suiBtnOutline(outline: boolean) {
    if (typeof outline === 'boolean') {
      this.hostClass = !!outline;
    }
  }

  constructor() { }

}
