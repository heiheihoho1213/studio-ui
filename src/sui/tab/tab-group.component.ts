import {
  Component,
  AfterContentInit,
  HostBinding,
  Input,
  Output,
  EventEmitter,
  ViewChildren,
  ContentChild,
  ContentChildren,
  QueryList,
  ChangeDetectorRef,
} from '@angular/core';
import { ComponentPortal } from '@angular/cdk/portal';

import { TabTitleDirective } from './tab-title.directive';
import { TabComponent } from './tab.component';

export type TabType = 'line' | 'card';

@Component({
  selector: 'sui-tab-group',
  templateUrl: './tab-group.component.html',
})
export class TabGroupComponent implements AfterContentInit {
  @HostBinding('class.sui-tab-group') true;

  @Input() type: TabType = 'card';

  @Input() selectedIndex = 0;
  @Output() selectedIndexChange = new EventEmitter();
  @ContentChildren(TabComponent) tabs: QueryList<TabComponent>;

  @Input() customTabComponent: any;
  @Input() maxCustomTabNumber: number;
  @ViewChildren(TabComponent) customTabs: QueryList<TabComponent>;
  customTabList: ComponentPortal<any>[] = [];

  /** Content for the tab title given by <ng-template sui-tab-title>. */
  @ContentChild(TabTitleDirective) titleTemplate: TabTitleDirective;

  get allTabs(): TabComponent[] {
    if (this.customTabs) {
      return this.tabs.toArray().concat(this.customTabs.toArray());
    } else {
      return this.tabs.toArray();
    }
  }

  get allowAddCustomTab(): boolean {
    if (this.customTabComponent) {
      if (this.maxCustomTabNumber) {
        return this.customTabList.length < this.maxCustomTabNumber;
      }
      return true;
    }

    return false;
  }

  constructor(
    private cdr: ChangeDetectorRef,
  ) {}

  ngAfterContentInit() {
    // 立即执行`show`可能会出现错误`Expression has changed after it was checked`
    setTimeout(() => {
      this.allTabs.forEach((tab, index) => {
        if (this.selectedIndex === index) {
          tab.show();
        }
      });
    });
  }

  selectTab(tab: TabComponent, index: number, silent: boolean) {
    if (!tab) {
      return;
    }
    this.selectedIndex = index;
    this.allTabs.forEach((p: TabComponent) => {
      p.hide();
    });
    tab.show();
    if (!silent) {
      this.selectedIndexChange.emit(index);
    }
  }

  addCustomTab() {
    const customTabPortal = new ComponentPortal(this.customTabComponent);
    this.customTabList.push(customTabPortal);
    this.cdr.detectChanges();
  }

  editCustomTab(tab: TabComponent) {
    tab.editing = true;
  }

  cancelEditCustomTab(tab: TabComponent) {
    tab.editing = false;
  }

  removeCustomTab(tab: TabComponent) {
    const index = this.customTabs.toArray().findIndex((_tab) => {
      return _tab === tab;
    });
    if (index > -1) {
      this.customTabList.splice(index, 1);
      this.selectTab(this.allTabs[0], 0, false);
      this.cdr.detectChanges();
    }
  }
}
