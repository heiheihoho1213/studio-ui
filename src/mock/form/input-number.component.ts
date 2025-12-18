import { Component, Input, forwardRef } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';

@Component({
  selector: 'sui-input-number',
  template: '<input type="number">',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputNumberComponent),
      multi: true,
    },
  ],
})
export class InputNumberComponent implements ControlValueAccessor {
  @Input() suiPlaceHolder = '';
  @Input() suiMin = -Infinity;
  @Input() suiMax = Infinity;
  @Input() errorMsgs = [];
  @Input() step: number;

  writeValue() {}

  registerOnChange() {}

  registerOnTouched() {}
}
