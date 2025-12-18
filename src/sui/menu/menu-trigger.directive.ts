import {
  Directive,
  HostBinding,
  HostListener,
  Input,
  Output,
  EventEmitter,
  ElementRef,
  Optional,
  Self,
  AfterViewInit,
  OnInit,
  OnDestroy,
} from '@angular/core';
import { asapScheduler, merge, of as observableOf, Subscription, Observable } from 'rxjs';
import { delay, filter } from 'rxjs/operators';

import { MenuComponent } from './menu.component';
import { MenuItemComponent } from './menu-item.component';

@Directive({
  selector: '[suiMenuTrigger]',
})
export class MenuTriggerDirective implements OnInit, OnDestroy, AfterViewInit {
  @HostBinding('class.sui-menu-open')
  get submenuOpenClass() {
    return this.submenuOpen;
  }

  private _submenu: MenuComponent;
  @Input('suiMenuTrigger')
  set submenu(value: MenuComponent) {
    if (value) {
      this._submenu = value;

      if (this.triggersSubmenu()) {
        this.submenu.isSubmenu = true;
      }

      /** Update open status */
      this.submenu.visible.subscribe((visible) => {
        this.submenuOpen = visible;
        this.suiMenuVisible.emit(visible);
      });

      /** Close on submenu being closed by click */
      this.submenu.closed
      .subscribe((reason) => {
        if (reason && reason === 'click' && this.parentMenu) {
          this.parentMenu.hideMenu('click');
        }
      });

      this.submenu.setOverlayOrigin(this);
    }
  }
  get submenu() {
    return this._submenu;
  }

  @Output() suiMenuVisible = new EventEmitter<boolean>();

  submenuOpen = false;
  hoverSubscription = Subscription.EMPTY;
  closingActionsSubscription = Subscription.EMPTY;

  @HostListener('click') onHostClick() {
    this.handleClick();
  }

  constructor(
    public elementRef: ElementRef,
    @Optional() private parentMenu: MenuComponent,
    @Optional() @Self() private menuItemInstance: MenuItemComponent,
  ) {
    if (this.parentMenu) {
      this.parentMenu.triggersSubmenu = this.triggersSubmenu();
    }
    if (this.menuItemInstance) {
      this.menuItemInstance.triggersSubmenu = this.triggersSubmenu();
    }
  }

  ngOnInit() {
  }

  ngAfterViewInit() {
    this.handleHover();
  }

  ngOnDestroy() {
    this.hoverSubscription.unsubscribe();
    this.closingActionsSubscription.unsubscribe();
  }

  /** Whether the menu triggers a sub-menu or a top-level one. */
  triggersSubmenu(): boolean {
    return !!(this.menuItemInstance && this.parentMenu);
  }

  handleClick() {
    if (this.triggersSubmenu() && this.submenuOpen) {
      return;
    }

    if (!this.submenuOpen) {
      this.showMenu();
    } else {
      this.hideMenu();
    }
  }

  handleHover() {
    if (!this.triggersSubmenu()) {
      return;
    }

    this.hoverSubscription = this.parentMenu.hovered()
    // Since we might have multiple competing triggers for the same menu (e.g. a sub-menu
    // with different data and triggers), we have to delay it by a tick to ensure that
    // it won't be closed immediately after it is opened.
    .pipe(
      filter(active => active === this.menuItemInstance),
      delay(0, asapScheduler),
    ).subscribe(() => {
      this.showMenu();
    });
  }

  showMenu() {
    if (this.triggersSubmenu()) {
      this.submenu.setSubMenuPosition();
    }
    Promise.resolve().then(() => {
      this.submenu.show();
      this.submenuOpen = true;
      this.closingActionsSubscription = this.menuClosingActions().subscribe(() => this.hideMenu());
    });
  }

  hideMenu() {
    Promise.resolve().then(() => {
      this.submenu.hide();
      this.submenuOpen = false;
      this.closingActionsSubscription.unsubscribe();
    });
  }

  /** Watch for parent close and hover close */
  menuClosingActions() {
    const parentClose = this.parentMenu ? this.parentMenu.closed : observableOf();
    const hover = this.parentMenu ? this.parentMenu.hovered().pipe(
      filter(active => active !== this.menuItemInstance),
      filter(() => this.submenuOpen),
    ) : observableOf();

    return merge(parentClose, hover);
  }
}
