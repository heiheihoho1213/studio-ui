import {
  Component,
  Optional,
  Inject,
  Input,
  Output,
  ViewChild,
  HostBinding,
  EventEmitter,
} from '@angular/core';

import {
  NgModel,
  NG_VALUE_ACCESSOR,
  NG_VALIDATORS,
  NG_ASYNC_VALIDATORS,
} from '@angular/forms';

import { ElementBase } from '../element-base';

@Component({
  selector: 'sui-textarea',
  templateUrl: './textarea.component.html',
  styleUrls: ['./textarea.component.sass'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: TextareaComponent,
    multi: true,
  }],
})
export class TextareaComponent extends ElementBase<string> {
  @HostBinding('class.sui-textarea') hostClass = true;
  @Input() placeholder: string;
  @Input() errorMsgs = [];
  @Input() maxlength: number;
  @Input() rows = 4;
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
