import {
  Component,
  OnInit,
  HostBinding,
  Input,
  Optional,
  HostListener,
  OnDestroy,
  TemplateRef,
  ElementRef,
} from '@angular/core';

import { SidenavComponent } from './sidenav.component';
import { SidenavSubmenuComponent } from './sidenav-submenu.component';
import { SidenavStateService } from './sidenav-state.service';

@Component({
  selector: 'sui-sidenav-item',
  templateUrl: './sidenav-item.component.html',
})
export class SidenavItemComponent implements OnInit, OnDestroy {
  @HostBinding('class.sui-sidenav-item') hostClass = true;

  // 是否折叠
  @HostBinding('class.collapsed') get collapsedClass() {
    return this.collapsed;
  }

  // 是否嵌套在submenu里
  @HostBinding('class.nested') get nestedClass() {
    return this.submenu;
  }

  // 是否选择高亮
  @HostBinding('class.active') get activeClass() {
    return this.state.isActive(this.key);
  }

  @Input() icon: string;

  @Input() key: string;

  @Input() sidenavItemTemplate: TemplateRef<{$implicit: boolean, collapsed: boolean, active: boolean}>;

  get collapsed() {
    return !this.submenu && this.sidenav.collapsed;
  }

  get context() {
    return {
      $implicit: this.collapsed,
      collapsed: this.collapsed,
      active: this.activeClass,
    };
  }

  @HostListener('click') click() {
    if (this.key !== undefined) {
      this.state.select(this.key);
    }
  }

  constructor(
    private sidenav: SidenavComponent,
    @Optional() private submenu: SidenavSubmenuComponent,
    private state: SidenavStateService,
    public elementRef: ElementRef,
  ) {}

  ngOnInit() {
    const submenuKey = this.submenu && this.submenu.key;
    this.state.register(this.key, submenuKey);
  }

  ngOnDestroy() {
    const submenuKey = this.submenu && this.submenu.key;
    this.state.unregister(this.key, submenuKey);
  }
}
