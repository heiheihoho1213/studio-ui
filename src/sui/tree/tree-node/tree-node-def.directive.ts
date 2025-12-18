import {
  CdkTreeNodeDef,
} from '@angular/cdk/tree';
import {
  Directive,
  Input,
} from '@angular/core';

/**
 * Wrapper for the CdkTree node definition with studio ui styles.
 */
@Directive({
  selector: '[suiTreeNodeDef]',
  providers: [{provide: CdkTreeNodeDef, useExisting: TreeNodeDefDirective}],
})
export class TreeNodeDefDirective<T> extends CdkTreeNodeDef<T> {
  @Input('when') suiTreeNodeDefWhen;
  @Input('TreeNode') data: T;
}
