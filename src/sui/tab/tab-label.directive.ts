import {Directive, TemplateRef, ViewContainerRef} from '@angular/core';
import {CdkPortal} from '@angular/cdk/portal';

@Directive({
  // tslint:disable-next-line
  selector: '[sui-tab-label]',
})
export class TabLabelDirective extends CdkPortal {

  constructor(
    templateRef: TemplateRef<any>,
    viewContainerRef: ViewContainerRef,
  ) {
    super(templateRef, viewContainerRef);
  }

}
