import {
  Component,
  OnInit,
  OnDestroy,
  Input,
  NgZone,
  ChangeDetectorRef,
  EventEmitter,
} from '@angular/core';
import { Observable, Subject, merge } from 'rxjs';
import { startWith, switchMap } from 'rxjs/operators';

import {
  Placement,
  OverlayEntry,
  DropdownAnimation,
  POSITION_MAP,
  DEFAULT_DROPDOWN_POSITIONS,
  DEFAULT_MENU_POSITIONS,
} from '../shared/shared';

import { MenuItemComponent } from './menu-item.component';

@Component({
  selector: 'sui-menu',
  templateUrl: './menu.component.html',
  animations: [
    DropdownAnimation,
  ],
})
export class MenuComponent extends OverlayEntry implements OnInit, OnDestroy {
  @Input('placement')
  set _placement(value: Placement) {
    this.placement.next(value);
  }
  @Input() customClass: string;

  /** Whether the menu is a sub-menu. */
  isSubmenu = false;

  /** Whether the menu has a sub-menu. */
  triggersSubmenu = false;

  closed = new EventEmitter<void | 'click'>();

  items: MenuItemComponent[] = [];

  itemChanges = new Subject<MenuItemComponent[]>();

  constructor(
    protected ngZone: NgZone,
    protected cdr: ChangeDetectorRef,
  ) {
    super(ngZone, cdr);
  }

  ngOnInit() {
    this.setPosition(this.placement.getValue());
  }

  ngOnDestroy() {
    this.closed.complete();
  }

  hovered(): Observable<MenuItemComponent> {
    return this.itemChanges.pipe(
      startWith(this.items),
      switchMap(items => merge(...items.map(item => item.hovered))),
    );
  }

  hideMenu(event?: void | 'click') {
    this.closed.emit(event);
    this.hide();
  }

  clickMenu($event) {
    $event.stopPropagation();
    if (!this.triggersSubmenu) {
      this.hideMenu('click');
    }
  }

  setPosition(placement: Placement) {
    placement = placement || 'bottomLeft';
    this.positions = [POSITION_MAP[placement], ...DEFAULT_DROPDOWN_POSITIONS];
    this.direction = this.toDirection(placement);
  }

  setSubMenuPosition() {
    this.positions = DEFAULT_MENU_POSITIONS;
    this.direction = 'right';
  }

  addItem(item: MenuItemComponent) {
    if (this.items.indexOf(item) === -1) {
      this.items.push(item);
      this.itemChanges.next(this.items);
    }
  }

  removeItem(item: MenuItemComponent) {
    const index = this.items.indexOf(item);

    if (this.items.indexOf(item) > -1) {
      this.items.splice(index, 1);
      this.itemChanges.next(this.items);
    }
  }
}
