import { Component, forwardRef } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';

@Component({
  selector: 'sui-timepicker',
  template: '',
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => TimepickerComponent),
    multi: true,
  }],
})
export class TimepickerComponent implements ControlValueAccessor {

  search() {}

  writeValue() {}

  registerOnChange() {}

  registerOnTouched() { }
}
