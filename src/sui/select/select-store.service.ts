import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';

import { SelectOptionComponent } from './select-option.component';

export class SelectOption {
  constructor(
    public value: any,
    public label: any,
    public selected: boolean = false,
  ) {}
}

export class SelectEvent {
  options: SelectOption[];
  // 是否是用户点击等事件触发
  isUserEvent: boolean;
}

export type SelectMode = 'single' | 'multiple';

@Injectable()
export class SelectStoreService {

  /** 选择模式 单选|多选 */
  mode: SelectMode = 'single';

  /** options的key，value对 */
  options: SelectOption[] = [];

  /** 选中标签值 */
  selectedLabel = '';

  /** 选中数组值 */
  selectedValues = [];

  private selectSubject: Subject<SelectEvent> = new Subject();

  selectOptionChange = this.selectSubject.asObservable();

  selectValuesChange = this.selectOptionChange.pipe(
    filter((e: SelectEvent) => e.isUserEvent),
    map((e: SelectEvent) => {
      const values = e.options.map((opt: SelectOption) => opt.value);
      if (this.mode === 'single') {
        return values.length > 0 ? values[0] : undefined;
      }
      return values;
    }),
  );

  get selectedOptions() {
    return this.options.filter((opt) => opt.selected);
  }

  get optionCount() {
    return this.options.length;
  }

  get hasSelected() {
    return this.selectedOptions.length > 0;
  }

  get allSelected() {
    return this.options.length > 0 && this.selectedOptions.length === this.options.length;
  }

  constructor() {
    this.selectOptionChange.subscribe(() => {
      this.selectedLabel = this.formatLabel();
    });
  }

  /** 添加 option */
  addOption(option: SelectOption) {
    this.options.push(option);
    if (this.selectedValues.indexOf(option.value) > -1) {
      this.select(option);
      this.onSelectChange(true);
    }
  }

  /** 移除 option */
  removeOption(option: SelectOption) {
    const idx = this.options.indexOf(option);
    this.options.splice(idx, 1);
    if (option.selected) {
      this.onSelectChange();
    }
  }

  /** option 点击调用 */
  toggleSelect(option: SelectOption) {
    if (this.mode === 'single') {
      this.select(option);
    } else {
      option.selected = !option.selected;
    }
    this.onSelectChange(true);
  }

  /** 只用于单选，选中某个option */
  select(option: SelectOption) {
    if (option.selected) {
      return;
    }
    this.options.forEach((opt) => opt.selected = false);
    option.selected = true;
  }

  /** 用于全选点击 */
  selectAll(value: boolean) {
    this.options.forEach((o) => o.selected = value);
    this.onSelectChange(true);
  }

  /** 点击清除 */
  clear() {
    this.options.forEach((opt) => opt.selected = false);
    this.onSelectChange(true);
  }

  selectByValues(values: any[]) {

    // 如果单选， 则只选择第一个值
    if (this.mode === 'single') {
      values = values.slice(0, 1);
    }
    this.selectedValues = values;
    this.options.forEach((opt) => {
      opt.selected = values.indexOf(opt.value) > -1;
    });
    this.onSelectChange();
  }

  onSelectChange(isUserEvent = false) {
    this.selectSubject.next({
      options: this.selectedOptions,
      isUserEvent: isUserEvent,
    });
  }

  formatLabel() {
    return this.selectedOptions.map((opt) => opt.label).join(', ');
  }

  destroy() {
    this.selectSubject.complete();
  }
}
