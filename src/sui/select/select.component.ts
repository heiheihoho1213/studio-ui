import {
  AfterContentChecked,
  Component,
  ChangeDetectorRef,
  ContentChild,
  ContentChildren,
  ElementRef,
  forwardRef,
  HostBinding,
  HostListener,
  Input,
  NgZone,
  OnInit,
  OnDestroy,
  Query,
  QueryList,
  ViewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import {
  OverlayEntry,
  Placement,
  DropdownAnimation,
  POSITION_MAP,
  DEFAULT_PICKER_POSITIONS,
} from '../shared/shared';

import {
  SelectMode,
  SelectEvent,
  SelectOption,
  SelectStoreService,
} from './select-store.service';

import { SelectOptionComponent } from './select-option.component';
import { SelectOptionAllComponent } from './select-option-all.component';

@Component({
  selector: 'sui-select',
  templateUrl: './select.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true,
    },
    SelectStoreService,
  ],
  animations: [
    DropdownAnimation,
  ],
})
// tslint:disable-next-line
export class SelectComponent extends OverlayEntry implements OnInit, ControlValueAccessor, AfterContentChecked, OnDestroy {
  @HostBinding('class.sui-select') hostClass = true;
  @HostBinding('class.sui-select-top') get goUp() {
    return this.direction === 'top';
  }
  @HostBinding('class.sui-select-allow-clear') get allowClearClass() {
    return this.allowClear;
  }
  @HostBinding('class.open') get openClass() {
    return this.visible.getValue();
  }
  @HostBinding('attr.disabled') get attrDisabled() {
    return this.disabled;
  }
  @HostBinding('attr.tabindex') get tabIndex() {
    return this.disabled ? null : 0;
  }

  @ViewChild('trigger') trigger: ElementRef;
  triggerWidth = 0;

  @ContentChild(SelectOptionAllComponent) optionAllComponent: Query;

  @ContentChildren(SelectOptionComponent) optionListComponent: QueryList<SelectOptionComponent>;

  hostWidth: number;

  @Input() allowSearch: boolean;
  @Input() placeholder = '';
  @Input() disabled: boolean;
  @Input('placement')
  set _placement(value: Placement) {
    this.placement.next(value);
  }
  @Input() searchKey = '';
  @Input() allowClear: boolean;
  @Input() set mode(value: SelectMode) {
    if (value) {
      this.store.mode = value;
    }
  }

  /** 搜索过滤 */
  searchFilter: string;

  /** 是否处在输入状态 */
  isComposing = false;

  get count() {
    return this.store.options.length;
  }

  get labelStyle(): { [ key: string ]: string } {
    let showSelectedValue = false;
    let opacity = 1;
    if (!this.allowSearch) {
      showSelectedValue = true;
    } else {
      if (this.visible.getValue()) {
        showSelectedValue = !(this.searchFilter || this.isComposing);
        if (showSelectedValue) {
          opacity = 0.4;
        }
      } else {
        showSelectedValue = true;
      }
    }
    return {
      visibility: showSelectedValue ? 'visible' : 'hidden',
      opacity: `${opacity}`,
    };
  }

  get showPlaceholder() {
    return !(this.store.selectedLabel || this.isComposing || this.searchFilter);
  }

  @HostListener('blur') onBlur() {
    this.controlValueAccessorTouchFn();
  }

  constructor(
    protected ngZone: NgZone,
    protected cdr: ChangeDetectorRef,
    private elementRef: ElementRef,
    public store: SelectStoreService,
  ) {
    super(ngZone, cdr);
  }

  ngOnInit() {
    this.setPosition(this.placement.getValue());
    this.allowSearch = Boolean(this.allowSearch);

    this.visible.subscribe((visible: boolean) => {
      if (visible) {
        this.setTriggerWidth();
      }
      // visible状态改变，清空搜索
      this.searchFilter = '';
    });

    this.store.selectOptionChange.subscribe((event: SelectEvent) => {
      // single模式下，发生用户点击事件，关闭下拉菜单
      if (event.isUserEvent && this.store.mode === 'single') {
        this.hide();
      } else if (event.isUserEvent && this.store.mode === 'multiple') {
        // multiple模式下，发生用户点击事件，自适应下拉菜单宽度
        this.setTriggerWidth();
      }
    });

    this.store.selectValuesChange.subscribe((values) => {
      this.controlValueAccessorChangeFn(values);
    });
  }

  ngAfterContentChecked() {
    // https://github.com/angular/material2/issues/10393
    // 只在下拉开启状况下更新hostWidth，减少对dom的访问
    if (this.openClass) {
      const currentHostWidth = this.elementRef && this.elementRef.nativeElement.offsetWidth;
      if (this.hostWidth !== currentHostWidth) {
        this.hostWidth = currentHostWidth;
      }
    }
  }

  ngOnDestroy() {
    this.store.destroy();
  }

  private controlValueAccessorChangeFn: (value: any) => void = () => { };
  private controlValueAccessorTouchFn: () => void = () => { };

  clear(event: MouseEvent) {
    event.stopPropagation();
    this.store.clear();
  }

  setTriggerWidth(): void {
    this.triggerWidth = this.getTriggerRect() && this.getTriggerRect().width;
  }

  getTriggerRect(): ClientRect {
    return this.trigger && this.trigger.nativeElement.getBoundingClientRect();
  }

  setPosition(placement: Placement) {
    placement = placement || 'bottomLeft';
    this.positions = [POSITION_MAP[placement], ...DEFAULT_PICKER_POSITIONS];
    this.direction = this.toDirection(placement);
  }

  writeValue(value: any) {
    if (this.store.mode === 'multiple') {
      this.store.selectByValues([].concat(value));
    } else {
      this.store.selectByValues([value]);
    }
  }

  registerOnChange(fn: (value: any) => void) {
    this.controlValueAccessorChangeFn = fn;
  }

  registerOnTouched(fn: () => void) {
    this.controlValueAccessorTouchFn = fn;
  }

  setDisabledState(disabled: boolean) {
    this.disabled = disabled;
  }
}
