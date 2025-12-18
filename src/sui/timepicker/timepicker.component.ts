import {
  Component,
  OnInit,
  ViewEncapsulation,
  forwardRef,
  ViewChild,
  Input,
  NgZone,
  ChangeDetectorRef,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ConnectionPositionPair } from '@angular/cdk/overlay';

import {
  OverlayEntry,
  Placement,
  DropdownAnimation,
  POSITION_MAP,
  DEFAULT_PICKER_POSITIONS,
} from '../shared/shared';
import { TimepickerInnerComponent } from './timepicker-inner.component';

@Component({
  selector: 'sui-timepicker',
  templateUrl: './timepicker.component.html',
  animations: [
    DropdownAnimation,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TimepickerComponent),
      multi: true,
    },
  ],
})
export class TimepickerComponent extends OverlayEntry implements OnInit, ControlValueAccessor {
  @ViewChild('trigger') trigger;
  @ViewChild(TimepickerInnerComponent) timepicker: TimepickerInnerComponent;

  value: Date = null;
  onChange: any = Function.prototype;
  onTouched: any = Function.prototype;

  @Input() format = 'HH:mm:ss';
  @Input() allowHour = true;
  @Input() allowMinute = true;
  @Input() allowSecond = true;

  @Input('placement')
  set _placement(value: Placement) {
    this.placement.next(value);
  }

  constructor(
    protected ngZone: NgZone,
    protected cdr: ChangeDetectorRef,
  ) {
    super(ngZone, cdr);
  }

  ngOnInit() {
    this.setPosition(this.placement.getValue());

    this.visible.subscribe((visible: boolean) => {
      if (visible) {
        setTimeout(() => {
          this.timepicker.initPosition();
        }, 0);
      }
    });
  }

  setPosition(placement: Placement) {
    placement = placement || 'bottomLeft';
    this.positions = [POSITION_MAP[placement], ...DEFAULT_PICKER_POSITIONS];
    this.direction = this.toDirection(placement);
  }

  onTimeChange() {
    this.onChange(this.value);
  }

  writeValue(value: any): void {
    this.value = value;
  }

  registerOnChange(fn: (_: any) => {}): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => {}): void {
    this.onTouched = fn;
  }
}
