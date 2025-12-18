import { Component, OnInit, HostBinding, Input, TemplateRef } from '@angular/core';
import { SidenavComponent } from './sidenav.component';

@Component({
  selector: 'sui-sidenav-item-group',
  templateUrl: './sidenav-item-group.component.html',
})
export class SidenavItemGroupComponent implements OnInit {
  @HostBinding('class.sui-sidenav-item-group') hostClass = true;

  @HostBinding('class.collapsed') get collapsedClass() {
    return this.sidenav.collapsed;
  }

  @Input() sidenavTitle: string;

  constructor(private sidenav: SidenavComponent) { }

  ngOnInit() {
  }

}
