import {
  Component,
  OnInit,
  HostBinding,
  Output,
  EventEmitter,
  Input,
  TemplateRef,
  ElementRef,
} from '@angular/core';

import { SidenavStateService, SidenavRouterHandlerType } from './sidenav-state.service';

@Component({
  selector: 'sui-sidenav',
  templateUrl: './sidenav.component.html',
  providers: [ SidenavStateService ],
})
export class SidenavComponent implements OnInit {
  @HostBinding('class.sui-sidenav') hostClass = true;

  @HostBinding('class.collapsed')
  get isCollapsed() {
    return this.collapsed;
  }

  @Input() selectedKey: string;

  @Input() set routeHandler(value) {
    if (value === false) {
      this.handlerType = 'normal';
    } else {
      this.handlerType = 'route';
    }
  }

  @Input() collapsed = false;

  @Input() sidenavTitle: string;

  @Input() sidenavHeadTemplate: TemplateRef<{$implicit: boolean, collapsed: boolean}>;

  @Input() sidenavTemplate: TemplateRef<{$implicit: boolean, collapsed: boolean}>;

  @Output() collapsedChange = new EventEmitter();

  @Output() selectChange = new EventEmitter();

  @Output() openChange = new EventEmitter();

  handlerType: SidenavRouterHandlerType;

  get context() {
    return {
      $implicit: this.collapsed,
      collapsed: this.collapsed,
    };
  }

  constructor(
    private state: SidenavStateService,
    public elementRef: ElementRef,
  ) { }

  ngOnInit() {
    this.state.selectedKeyObservable.subscribe((selectedKey) => {
      if (selectedKey !== this.selectedKey) {
        this.selectChange.emit(selectedKey);
      }
    });
    setTimeout(() => {
      this.state.init(this.handlerType, this.selectedKey);
    });
  }

  toggle() {
    this.collapsed = !this.collapsed;
    this.collapsedChange.emit(this.collapsed);
  }
}
