import { Component, HostBinding } from '@angular/core';

@Component({
  selector: 'sui-dropdown-item',
  template: '<ng-content></ng-content>',
})
export class DropdownItemComponent {
  @HostBinding('class.sui-dropdown-item') hostClass = true;
}
