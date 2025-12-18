import {Directive, TemplateRef, ViewContainerRef} from '@angular/core';
import {CdkPortal} from '@angular/cdk/portal';

@Directive({
  // tslint:disable-next-line
  selector: '[sui-datepicker-content]'
})
export class DatepickerContentDirective extends CdkPortal {

  constructor(
    templateRef: TemplateRef<any>,
    viewContainerRef: ViewContainerRef,
  ) {
    super(templateRef, viewContainerRef);
  }

}
