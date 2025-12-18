import {
  Component,
  OnInit,
  ContentChild,
  ViewChild,
  ViewContainerRef,
  TemplateRef,
  Input,
  HostBinding,
  ElementRef,
} from '@angular/core';

import { TabPaneDirective } from './tab-pane.directive';
import { TabLabelDirective } from './tab-label.directive';

@Component({
  selector: 'sui-tab',
  template: '<ng-template><ng-content></ng-content></ng-template>',
})
export class TabComponent implements OnInit {

  /** Template inside the tab view that contains an <ng-content>. */
  @ViewChild(TemplateRef) template: TemplateRef<any>;

  /** Content for the tab label given by <ng-template sui-tab-label>. */
  @ContentChild(TabLabelDirective) labelTemplate: TabLabelDirective;

  /** (Optional) Tab pane to init/destroy completely */
  @ContentChild(TabPaneDirective) tabPane: TabPaneDirective;

  /** The plain text label for the tab, used when there is no template label. */
  // tslint:disable-next-line
  @Input('label') labelText = '';

  /** Mark this tab as a custom tab */
  @Input() custom = false;
  editing = false;

  constructor(
    private viewContainerRef: ViewContainerRef,
  ) { }

  ngOnInit() {
    this.hide();

    if (this.custom) {
      this.labelText = '自定义';
    }
  }

  show() {
    this.viewContainerRef.createEmbeddedView(this.template);
    if (this.tabPane) {
      this.tabPane.show();
    }
  }

  hide() {
    this.viewContainerRef.clear();
    if (this.tabPane) {
      this.tabPane.hide();
    }
  }

}
