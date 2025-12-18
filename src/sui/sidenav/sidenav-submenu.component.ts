import {
  Component,
  OnInit,
  HostBinding,
  Input,
  HostListener,
  TemplateRef,
  ElementRef,
  NgZone,
  ChangeDetectorRef,
} from '@angular/core';
import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';

import { OverlayEntry, POSITION_MAP } from '../shared/shared';

import { SidenavComponent } from './sidenav.component';
import { SidenavStateService } from './sidenav-state.service';

let ID = 1;

const SHOW_HIDE_DELAY = 200;

@Component({
  selector: 'sui-sidenav-submenu',
  templateUrl: './sidenav-submenu.component.html',
  animations: [
    trigger('showHide', [
      state('true', style({
        transform: 'scaleY(1)',
        transformOrigin: '0 0',
        overflow: 'hidden',
      })),
      state('void', style({
        opacity: 0,
        transform: 'scaleY(0.8)',
        transformOrigin: '0 0',
        height: '0px',
        overflow: 'hidden',
      })),
      transition('void => true', [
        animate(`${SHOW_HIDE_DELAY}ms cubic-bezier(0.23, 1, 0.32, 1)`),
      ]),
    ]),
  ],
})
export class SidenavSubmenuComponent extends OverlayEntry implements OnInit {
  @HostBinding('class.sui-sidenav-submenu') hostClass = true;

  // 是否折叠
  @HostBinding('class.collapsed') get collapsedClass() {
    return this.collapsed;
  }

  @Input() icon: string;

  @Input() background: string;

  @Input() sidenavTitle: string;

  @Input() sidenavTitleTemplate: TemplateRef<{$implicit: boolean, collapsed: boolean, active: boolean}>;

  // 传入需要左对齐的元素组件
  @Input() alignTo: {elementRef: ElementRef};

  @Input() set key(value) {
    this._key = value;
    if (value !== null && value !== undefined) {
      this.hasInputKey = true;
    }
  }

  get key() {
    return this._key;
  }

  sidenavKeys: string[] = [];

  // 用于submenu的唯一标识符
  private _key = `SUBMENU_${ID ++}`;

  // 标识是否传入了key, 若传入则可选中。
  hasInputKey = false;

  /** head是否被hover */
  hovered: boolean;

  /** float区域是否被hover */
  floatHovered: boolean;

  private state: SidenavStateService;

  @HostListener('mouseenter') mouseenter() {
    this.hovered = true;
    this.showFloatChildren();
  }

  @HostListener('mouseleave') mouseleave() {
    this.hovered = false;
    this.hideFloatChildren();
  }

  get collapsed() {
    return this.sidenav.collapsed;
  }

  // 是否高亮，当子menu-item被选中时高亮
  get active() {
    return this.state.isSubmenuActive(this.key)
      || (this.hasInputKey && this.state.isActive(this.key));
  }

  get open() {
    return this.state.submenuOpens[this.key];
  }

  get context() {
    return {
      $implicit: this.collapsed,
      collapsed: this.collapsed,
      active: this.active,
    };
  }

  get headPaddingRight() {
    if (this.collapsed) {
      return 0;
    } else {
      return 16;
    }
  }

  constructor(
    protected ngZone: NgZone,
    protected cdr: ChangeDetectorRef,
    public elementRef: ElementRef,
    private sidenav: SidenavComponent,
    private menuState: SidenavStateService,
  ) {
    super(ngZone, cdr);
    this.state = menuState;
  }

  ngOnInit() {
    this.state.submenuOpens[this.key] = false;
    this.state.registerSubmenu(this.key);

    const dirs = ['rightTop', 'rightBottom'];
    this.positions = dirs.map((dir) => POSITION_MAP[dir]);
    if (this.alignTo) {
      this.setOverlayOrigin(this.alignTo);
    } else {
      this.setOverlayOrigin(this);
    }
  }

  toggleOpen() {
    if (this.hasInputKey) {
      this.state.select(this.key);
    }
    this.state.submenuOpens[this.key] = !this.state.submenuOpens[this.key];
  }

  showFloatChildren() {
    setTimeout(() => {
      if (!this.hovered) { // Cancel showing if not hovering
        return;
      }
      const visible = this.visible.getValue();
      if (!visible) {
        this.show();
      }
    }, SHOW_HIDE_DELAY);
  }

  hideFloatChildren() {
    setTimeout(() => {
      if (this.hovered) { // Cancel hiding if still hovering
        return;
      }
      const visible = this.visible.getValue();
      if (!this.hovered && !this.floatHovered && visible) {
        this.hide();
      }
    }, SHOW_HIDE_DELAY);
  }

  mouseenterFloat() {
    this.floatHovered = true;
  }

  mouseleaveFloat() {
    this.floatHovered = false;
    this.hideFloatChildren();
  }
}
