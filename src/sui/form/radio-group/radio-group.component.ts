import {
  Component,
  Input,
  HostBinding,
} from '@angular/core';

import {
  NG_VALUE_ACCESSOR,
  ControlValueAccessor,
} from '@angular/forms';

@Component({
  selector: 'sui-radio-group',
  templateUrl: './radio-group.component.html',
  styleUrls: ['./radio-group.component.sass'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: RadioGroupComponent,
    multi: true,
  }],
})
export class RadioGroupComponent implements ControlValueAccessor {
  @HostBinding('class.sui-radio-group') hostClass = true;
  @Input() name: string;

  private innerValue: string;
  private innerDisabled = false;
  private controlValueAccessorChangeFn: (value: any) => void = () => { };
  private controlValueAccessorTouchFn: () => void = () => { };

  get value(): string {
    return this.innerValue;
  }

  set value(value: string) {
    if (this.innerValue !== value) {
      this.innerValue = value;
      this.controlValueAccessorChangeFn(value);
    }
  }

  get disabled() {
    return this.innerDisabled;
  }

  @Input() set disabled(value: any) {
    const disabled = !(value === false);
    this.setDisabledState(disabled);
  }

  constructor() {}

  updateValue(newValue) {
    this.value = newValue;
  }

  writeValue(value: string) {
    this.innerValue = value;
  }

  registerOnChange(fn: (value: string) => void) {
    this.controlValueAccessorChangeFn = fn;
  }

  registerOnTouched(fn: () => void) {
    this.controlValueAccessorTouchFn = fn;
  }

  setDisabledState(disabled: boolean) {
    this.innerDisabled = disabled;
  }
}
