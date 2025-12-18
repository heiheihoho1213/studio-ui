import {
  Component,
  OnInit,
  OnDestroy,
  Input,
  HostBinding,
} from '@angular/core';
import { FormItemComponent } from '../form-item/form-item.component';

@Component({
  selector: 'sui-form-error',
  templateUrl: './form-error.component.html',
})
export class FormErrorComponent implements OnInit, OnDestroy {
  @HostBinding('class.sui-form-error') hostClass = true;
  @Input() validationResults: Object[];
  @Input() errorMsgs = [];

  constructor(
    private formItem?: FormItemComponent,
  ) { }

  ngOnInit() {
    this.formItem.increFormError();
  }

  ngOnDestroy() {
    this.formItem.decreFormError();
  }

}
