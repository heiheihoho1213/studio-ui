import {
  Component,
  HostBinding,
} from '@angular/core';

@Component({
  selector: 'sui-breadcrumb',
  templateUrl: './breadcrumb.component.html',
})
export class BreadcrumbComponent {
  @HostBinding('class.sui-breadcrumb') true;

  constructor() { }
}
