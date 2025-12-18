import {
  Component,
  OnInit,
  OnDestroy,
  HostBinding,
  HostListener,
  Host,
  Optional,
} from '@angular/core';
import { Subject } from 'rxjs';

import { MenuComponent } from './menu.component';

@Component({
  selector: 'sui-menu-item',
  template: '<ng-content></ng-content>',
})
export class MenuItemComponent implements OnInit, OnDestroy {
  @HostBinding('class.sui-menu-item') hostClass = true;
  @HostBinding('class.sui-menu-item-trigger')
  get triggerClass() {
    return this.triggersSubmenu;
  }

  hovered: Subject<MenuItemComponent> = new Subject<MenuItemComponent>();

  /** Whether the menu item acts as a trigger for a sub-menu. */
  triggersSubmenu = false;

  @HostListener('mouseenter') onHostHover() {
    this.handleHover();
  }

  constructor(
    @Optional() @Host() public menu: MenuComponent,
  ) {
    if (this.menu) {
      this.menu.addItem(this);
    }
  }

  ngOnInit() {
  }

  ngOnDestroy() {
    if (this.menu) {
      this.menu.removeItem(this);
    }

    this.hovered.complete();
  }

  handleHover() {
    this.hovered.next(this);
  }
}
