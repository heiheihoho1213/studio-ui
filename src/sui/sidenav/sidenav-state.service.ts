import { Injectable } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { filter, skip, map, distinctUntilChanged } from 'rxjs/operators';

export type SidenavRouterHandlerType = 'normal' | 'route';

@Injectable()
export class SidenavRouterHandler {
  constructor(
    private router: Router,
  ) {}

  urlObservable: Observable<string> = this.router.events.pipe(
    filter((event) => event instanceof NavigationEnd),
    map((event: NavigationEnd) => event.url),
  );

  findActive(urls: string[]) {
    return urls.find((url) => this.router.isActive(url, false));
  }

  nav(url: string) {
    this.router.navigateByUrl(url);
  }
}

@Injectable()
export class SidenavStateService {

  handler: SidenavRouterHandlerType = 'normal';

  itemKeys: string[] = [];

  submenuKeys: {[key: string]: string[]} = {};

  submenuOpens: {[key: string]: boolean} = {};

  selectedKeySubject = new BehaviorSubject<string>(null);

  // 观察对象有初始化null，skip第一个结果
  selectedKeyObservable = this.selectedKeySubject.asObservable().pipe(
    skip(1),
    distinctUntilChanged(),
  );

  constructor(
    private routerHandler: SidenavRouterHandler,
  ) {
  }

  init(handler: SidenavRouterHandlerType, selectedKey: string) {
    this.initHandler(handler);
    if (selectedKey) {
      this.select(selectedKey);
    }
    if (this.handler === 'route') {
      this.openSelectedMenuItem();
    }
  }

  initHandler(handler: SidenavRouterHandlerType) {
    this.handler = handler;
    if (this.handler === 'route') {
      this.routerHandler.urlObservable.subscribe((url) => {
        this.openSelectedMenuItem();
      });
    }
  }

  openSelectedMenuItem() {
    const selectedItemKey = this.routerHandler.findActive(this.itemKeys);
    const selectedSubKey = this.routerHandler.findActive(Object.keys(this.submenuKeys));
    if (selectedItemKey) {
      this.updateSelectedKey(selectedItemKey);
      const submenuKey = Object.keys(this.submenuOpens).find((key) => this.isSubmenuActive(key));
      if (submenuKey) {
        this.submenuOpens[submenuKey] = true;
      }
    } else if (selectedSubKey) {
      this.updateSelectedKey(selectedSubKey);
    }
  }

  select(itemKey: string) {
    if (this.handler === 'route') {
      this.routerHandler.nav(itemKey);
    } else {
      this.updateSelectedKey(itemKey);
    }
  }

  isActive(itemKey: string) {
    const selectedKey = this.selectedKeySubject.getValue();
    return selectedKey === itemKey;
  }

  isSubmenuActive(submenuKey: string) {
    const keys = this.submenuKeys[submenuKey] || [];
    const selectedKey = this.selectedKeySubject.getValue();
    return keys.indexOf(selectedKey) !== -1;
  }

  updateSelectedKey(key: string) {
    this.selectedKeySubject.next(key);
  }

  register(itemKey: string, submenuKey?: string) {
    this.itemKeys.push(itemKey);
    if (submenuKey) {
      this.submenuKeys[submenuKey] = this.submenuKeys[submenuKey];
      this.submenuKeys[submenuKey].push(itemKey);
    }
    this.openSelectedMenuItem();
  }

  unregister(itemKey: string, submenuKey?: string) {
    const idx = this.itemKeys.indexOf(itemKey);
    this.itemKeys.splice(idx, 1);
    if (submenuKey) {
      const sIdx = this.submenuKeys[submenuKey].indexOf(itemKey);
      this.submenuKeys[submenuKey].splice(sIdx, 1);
    }
  }

  registerSubmenu(submenuKey: string) {
    this.submenuKeys[submenuKey] = [];
  }

}
