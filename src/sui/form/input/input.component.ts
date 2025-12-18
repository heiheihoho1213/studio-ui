import {
  Component,
  Optional,
  Inject,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  HostBinding,
} from '@angular/core';

import {
  NgModel,
  NG_VALUE_ACCESSOR,
  NG_VALIDATORS,
  NG_ASYNC_VALIDATORS,
} from '@angular/forms';

import { ElementBase } from '../element-base';

@Component({
  selector: 'sui-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.sass'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: InputComponent,
    multi: true,
  }],
})
export class InputComponent extends ElementBase<string> {
  @HostBinding('class.sui-input') hostClass = true;
  /** 前缀图标 */
  @Input() prefix: string;
  /** 后缀图标 */
  @Input() suffix: string;
  @Input() placeholder: string;
  @Input() type = 'text';
  @Input() errorMsgs = [];
  @Input() maxlength: number;
  @Output() clickPrefix = new EventEmitter();
  @Output() clickSuffix = new EventEmitter();
  @Output() input = new EventEmitter();
  @Output() focus = new EventEmitter();
  @Output() blur = new EventEmitter();

  get parsedPlaceholder() {
    return this.placeholder || '';
  }

  @ViewChild(NgModel, { static: true }) model: NgModel;

  constructor(
    @Optional() @Inject(NG_VALIDATORS) validators: Array<any>,
    @Optional() @Inject(NG_ASYNC_VALIDATORS) asyncValidators: Array<any>,
  ) {
    super(validators, asyncValidators);
  }
}
