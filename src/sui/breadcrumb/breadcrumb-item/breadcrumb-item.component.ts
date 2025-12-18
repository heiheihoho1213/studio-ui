import { Component, OnInit, HostBinding } from '@angular/core';

@Component({
  selector: 'sui-breadcrumb-item',
  templateUrl: './breadcrumb-item.component.html',
})
export class BreadcrumbItemComponent implements OnInit {
  @HostBinding('class.sui-breadcrumb-item') true;

  constructor() { }

  ngOnInit() {
  }

}
