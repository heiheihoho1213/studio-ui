import { TreeControl, CdkTreeNodeToggle } from '@angular/cdk/tree';
import {
  Directive,
  Input,
  HostBinding,
  HostListener,
} from '@angular/core';

/**
 * Wrapper for the CdkTree's toggle with studio ui styles.
 */
@Directive({
  selector: '[suiTreeNodeToggle]',
  providers: [{provide: CdkTreeNodeToggle, useExisting: TreeNodeToggleDirective}],
})
export class TreeNodeToggleDirective<T> extends CdkTreeNodeToggle<T> {
  @HostBinding('class.sui-tree-node-toggle') hostClass = true;

  @Input('suiTreeNodeToggleRecursive') recursive = false;
}
