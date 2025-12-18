import {
  Component,
  Optional,
  Inject,
  Input,
  ViewChild,
  Host,
  HostBinding,
} from '@angular/core';

import { RadioGroupComponent } from '../radio-group/radio-group.component';

@Component({
  selector: 'sui-radio-item',
  templateUrl: './radio-item.component.html',
  styleUrls: ['./radio-item.component.sass'],
})
export class RadioItemComponent {
  @HostBinding('class.sui-radio-item') hostClass = true;

  @HostBinding('class.selected')
  get selected() {
    return this.radioValue === this.radioGroup.value;
  }

  @HostBinding('class.disabled')
  get isDisabled() {
    return this.radioGroup.disabled;
  }

  // tslint:disable-next-line
  @Input('value') radioValue: string;
  radioGroup: RadioGroupComponent;

  constructor(
    @Host() radioGroup: RadioGroupComponent,
  ) {
    this.radioGroup = radioGroup;
  }

}
