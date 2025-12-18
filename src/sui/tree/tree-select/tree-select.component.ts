import {
  Component,
  HostBinding,
  Input,
} from '@angular/core';

import { TreeComponent } from '../tree.component';
import { TreeNodeDirective } from '../tree-node/tree-node.directive';
import { TreeSelectControl } from './tree-select.control';

@Component({
  selector: 'sui-tree-select',
  templateUrl: './tree-select.component.html',
})
export class TreeSelectComponent<T> {
  @HostBinding('class.sui-tree-select') hostClass = true;
  @Input() autoSelectParent = true;

  get treeNodeData() {
    return this._treeNode.data;
  }

  select: TreeSelectControl<T>;

  constructor(
    protected _tree: TreeComponent<T>,
    protected _treeNode: TreeNodeDirective<T>,
  ) {
    this.select = this._tree.select();
  }

  onSelected() {
    this.select.refreshSelectState(this.treeNodeData, this.autoSelectParent);
  }
}
