import {
  Component,
  ContentChild,
  Input,
  forwardRef,
  ViewChild,
  HostBinding,
  OnInit,
  NgZone,
  ChangeDetectorRef,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ConnectedOverlayPositionChange } from '@angular/cdk/overlay';

import {
  OverlayEntry,
  Placement,
  DropdownAnimation,
  POSITION_MAP,
  DEFAULT_PICKER_POSITIONS,
} from '../shared/shared';
import { TimepickerInnerComponent } from '../timepicker/timepicker.module';
import { DatepickerContentDirective } from './datepicker-content.directive';

@Component({
  selector: 'sui-datepicker',
  templateUrl: './datepicker.component.html',
  animations: [
    DropdownAnimation,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DatepickerComponent),
      multi: true,
    },
  ],
})
export class DatepickerComponent extends OverlayEntry implements OnInit, ControlValueAccessor {
  @HostBinding('class.sui-datepicker') hostClass = true;

  mode: 'decade' | 'year' | 'month' | 'day' | 'time' = 'day';
  today = new Date();
  selectedMonth = this.value.getMonth();
  selectedYear = this.value.getFullYear();
  selectedDate = this.value.getDate();
  showMonth = (new Date()).getMonth();
  showYear = (new Date()).getFullYear();
  startDecade = Math.floor(this.showYear / 10) * 10;
  yearPanel: Array<Array<string>> = [];
  // ngModel Access
  onChange: any = Function.prototype;
  onTouched: any = Function.prototype;
  @Input() showTime = false;
  @Input() format = 'yyyy-MM-dd HH:mm';
  @Input() required = false;
  @Input() placeholder = '';
  @Input('placement')
  set _placement(value: Placement) {
    this.placement.next(value);
  }
  @ViewChild('trigger') trigger;
  @ViewChild(TimepickerInnerComponent) timepicker: TimepickerInnerComponent;

  /** Custom content given by <ng-template sui-datepicker-content>. */
  @ContentChild(DatepickerContentDirective) contentTemplate: DatepickerContentDirective;

  currentDate = new Date();
  valueSource: Date = null;
  set value(value: Date) {
    if (value && typeof value.getMonth !== 'function') {
      value = new Date(value);
    }
    this.updateValue(value);
  }
  get value(): Date {
    if (!this.currentDate) {
      this.currentDate = new Date();
    }
    return this.valueSource || this.currentDate;
  }

  constructor(
    protected ngZone: NgZone,
    protected cdr: ChangeDetectorRef,
  ) {
    super(ngZone, cdr);
  }

  ngOnInit() {
    this.generateYearPanel();
    this.setPosition(this.placement.getValue());

    this.visible.subscribe((visible: boolean) => {
      if (visible) {
        this.mode = 'day';
      }
    });
  }

  clearCalendar($event) {
    $event.stopPropagation();
    this.value = null;
    this.onChange(null);
  }

  changeTime($event) {
    this.valueSource = $event;
    this.onChange(this.value);
  }

  preYear() {
    this.showYear = this.showYear - 1;
  }

  nextYear() {
    this.showYear = this.showYear + 1;
  }

  preMonth() {
    if (this.showMonth - 1 < 0) {
      this.showMonth = 11;
      this.preYear();
    } else {
      this.showMonth = this.showMonth - 1;
    }
  }

  nextMonth() {
    if (this.showMonth + 1 > 11) {
      this.showMonth = 0;
      this.nextYear();
    } else {
      this.showMonth = this.showMonth + 1;
    }
  }

  setShowYear(year, $event) {
    $event.stopPropagation();
    this.showYear = year;
    this.mode = 'year';
  }

  preDecade() {
    this.startDecade = this.startDecade - 10;
  }

  nextDecade() {
    this.startDecade = this.startDecade + 10;
  }

  changeToToday() {
    this.currentDate = new Date();
    this.value = this.currentDate;
    this.onChange(this.valueSource);
    this.hide();
  }

  clickDay(day) {
    if (!this.showTime) {
      this.hide();
      this.value = day.date;
      this.onChange(this.valueSource);
    } else {
      const currentValue = new Date(this.value);
      currentValue.setFullYear(day.date.getFullYear());
      currentValue.setMonth(day.date.getMonth());
      currentValue.setDate(day.date.getDate());
      this.value = currentValue;
      this.onChange(this.value);
    }
  }

  clickMonth(month) {
    const currentValue = new Date(this.value);
    currentValue.setFullYear(this.showYear);
    currentValue.setMonth(month.index);
    this.value = currentValue;
    this.onChange(this.valueSource);
    this.showMonth = month.index;
    this.mode = 'year';
  }

  changeMonthView() {
    this.mode = 'month';
  }

  changeDecadeView($event) {
    $event.stopPropagation();
    this.mode = 'decade';
  }

  changeTimeView($event) {
    $event.stopPropagation();
    this.mode = 'time';
    setTimeout(() => {
      this.timepicker.initPosition();
    });
  }

  changeYearView($event) {
    $event.stopPropagation();
    this.mode = 'year';
  }

  generateYearPanel() {
    let _t = [];
    for (let i = 0; i < 10; i++) {
      if (i === 1 || i === 4 || i === 7 || i === 9) {
        _t.push(i);
        this.yearPanel.push(_t);
        _t = [];
      } else {
        _t.push(i);
      }
    }
    this.yearPanel[ 0 ].unshift('start');
    this.yearPanel[ 3 ].push('end');
  }

  setPosition(placement: Placement) {
    placement = placement || 'bottomLeft';
    this.positions = [POSITION_MAP[placement], ...DEFAULT_PICKER_POSITIONS];
    this.direction = this.toDirection(placement);
  }

  writeValue(value: any): void {
    if (value && typeof value.getMonth !== 'function') {
      value = new Date(value);
    }
    this.updateValue(value);
  }

  registerOnChange(fn: (_: any) => {}): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => {}): void {
    this.onTouched = fn;
  }

  private updateValue(value: any) {
    if (this.valueSource === value) {
      return;
    }
    this.valueSource = value;
    this.selectedMonth = this.value.getMonth();
    this.selectedYear = this.value.getFullYear();
    this.selectedDate = this.value.getDate();
    this.showYear = this.value.getFullYear();
    this.showMonth = this.value.getMonth();
    this.startDecade = Math.floor(this.showYear / 10) * 10;
  }

}
