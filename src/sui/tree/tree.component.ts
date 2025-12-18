import {
  ChangeDetectionStrategy,
  Component,
  ViewChild,
  HostBinding,
  EventEmitter,
} from '@angular/core';
import { CdkTree } from '@angular/cdk/tree';

import { TreeNodeOutletDirective } from './tree-node/tree-node-outlet.directive';
import { TreeSelectControl } from './tree-select/tree-select.control';

/**
 * Wrapper for the CdkTree with studio ui design styles.
 */
@Component({
  selector: 'sui-tree',
  template: '<ng-container suiTreeNodeOutlet></ng-container>',
  changeDetection: ChangeDetectionStrategy.Default,
  providers: [{provide: CdkTree, useExisting: TreeComponent}],
})
export class TreeComponent<T> extends CdkTree<T> {
  @HostBinding('class.sui-tree') hostClass = true;

  @ViewChild(TreeNodeOutletDirective, {static: true}) _nodeOutlet: TreeNodeOutletDirective;

  selectControl: TreeSelectControl<T>;

  select() {
    this.selectControl = this.selectControl || new TreeSelectControl(this);
    return this.selectControl;
  }
}
