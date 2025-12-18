import {
  Component,
  Optional,
  Inject,
  ViewEncapsulation,
  Output,
  Input,
  EventEmitter,
  ElementRef,
  Renderer2,
  ViewChild,
  HostBinding,
  forwardRef,
} from '@angular/core';

import {
  NgModel,
  NG_VALUE_ACCESSOR,
  NG_VALIDATORS,
  NG_ASYNC_VALIDATORS,
} from '@angular/forms';

import { ElementBase } from '../element-base';

@Component({
  selector: 'sui-input-number',
  encapsulation: ViewEncapsulation.None,
  templateUrl: './input-number.component.html',
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => InputNumberComponent),
    multi: true,
  }],
})
export class InputNumberComponent extends ElementBase<number> {
  @HostBinding('class.sui-input-number') host = true;
  @HostBinding('class.sui-input-number-disabled') disabled;

  @ViewChild('inputNumber') inputNumber: ElementRef;
  @ViewChild(NgModel, { static: true }) model: NgModel;

  private el: HTMLElement;
  private precisionStep = 0;
  private precisionFactor = 1;
  private stepValue = 1;

  @Output() blur = new EventEmitter();

  @Input() placeholder = '';
  @Input() suiMinValue = -Infinity;
  @Input() suiMaxValue = Infinity;
  @Input() errorMsgs = [];

  @Input()
  get step(): number {
    return this.stepValue;
  }

  set step(value: number) {
    this.stepValue = value;
    const stepString = value.toString();
    if (stepString.indexOf('e-') >= 0) {
      this.precisionStep = parseInt(stepString.slice(stepString.indexOf('e-')), 10);
    }
    if (stepString.indexOf('.') >= 0) {
      this.precisionStep = stepString.length - stepString.indexOf('.') - 1;
    }
    this.precisionFactor = Math.pow(10, this.precisionStep);
  }

  constructor(
    @Optional() @Inject(NG_VALIDATORS) validators: Array<any>,
    @Optional() @Inject(NG_ASYNC_VALIDATORS) asyncValidators: Array<any>,
    private elementRef: ElementRef,
    private renderer: Renderer2,
  ) {
    super(validators, asyncValidators);
    this.el = this.elementRef.nativeElement;
  }

  get disabledUp() {
    return (this.value !== undefined) && !((this.value + this.step) <= this.suiMaxValue);
  }

  get disabledDown() {
    return (this.value !== undefined) && !((this.value - this.step) >= this.suiMinValue);
  }

  numberUp($event) {
    $event.preventDefault();
    $event.stopPropagation();
    if (this.value === undefined) {
      this.value = this.suiMinValue || 0;
    }
    if (!this.disabledUp) {
      this.value = this.toPrecisionAsStep(
        (this.precisionFactor * this.value + this.precisionFactor * this.step) / this.precisionFactor,
      );
    }
  }

  numberDown($event) {
    $event.preventDefault();
    $event.stopPropagation();
    if (this.value === undefined) {
      this.value = this.suiMinValue || 0;
    }
    if (!this.disabledDown) {
      this.value = this.toPrecisionAsStep(
        (this.precisionFactor * this.value - this.precisionFactor * this.step) / this.precisionFactor,
      );
    }
  }

  private toPrecisionAsStep(num) {
    if (isNaN(num) || num === '') {
      return num;
    }
    return Number(Number(num).toFixed(this.precisionStep));
  }
}
