import {Directive, TemplateRef, ViewContainerRef} from '@angular/core';
import {CdkPortal} from '@angular/cdk/portal';

@Directive({
  // tslint:disable-next-line
  selector: '[sui-tab-title]',
})
export class TabTitleDirective extends CdkPortal {

  constructor(
    templateRef: TemplateRef<any>,
    viewContainerRef: ViewContainerRef,
  ) {
    super(templateRef, viewContainerRef);
  }

}
