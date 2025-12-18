import {
  Component,
  Input,
  HostBinding,
  Host,
  ContentChild,
  ElementRef,
  TemplateRef,
} from '@angular/core';
import { RequiredValidator } from '@angular/forms';

import { FormDirective } from '../form.directive';

@Component({
  selector: 'sui-form-item',
  templateUrl: './form-item.component.html',
})
export class FormItemComponent {
  @HostBinding('class.sui-form-item') hostClass = true;
  @Input() label: string;
  @Input() labelFlex: string;
  @Input() labelTemplate: TemplateRef<any>;
  @Input() inputFlex: string;
  @ContentChild(RequiredValidator) requiredValidator: RequiredValidator;

  get required(): boolean | string {
    if (!this.requiredValidator) {
      return false;
    }
    return this.requiredValidator.required;
  }

  formErrorCount = 0;

  get _labelFlex() {
    return this.labelFlex || this.form.labelFlex;
  }

  get _inputFlex() {
    return this.inputFlex || this.form.inputFlex;
  }

  constructor(
    @Host() private form: FormDirective,
    private elementRef: ElementRef,
  ) {}

  increFormError() {
    this.formErrorCount ++;
    this.updateHostClass();
  }

  decreFormError() {
    this.formErrorCount --;
    this.updateHostClass();
  }

  // 不能用HostBinding，因为是从子元素出发父元素，引起Angular check error。
  updateHostClass() {
    const element: HTMLElement = this.elementRef.nativeElement;
    const withErrorClass = 'sui-form-item-with-error';
    if (this.formErrorCount > 0) {
      element.classList.add(withErrorClass);
    } else {
      element.classList.remove(withErrorClass);
    }
  }
}
