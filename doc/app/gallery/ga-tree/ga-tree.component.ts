import { Component, OnInit, ViewChild } from '@angular/core';
import { NestedTreeControl } from '@angular/cdk/tree';
import { of, BehaviorSubject } from 'rxjs';
import { delay } from 'rxjs/operators';

@Component({
  selector: 'sui-ga-tree',
  templateUrl: './ga-tree.component.html',
  styleUrls: ['./ga-tree.component.sass'],
})
export class GaTreeComponent implements OnInit {
  @ViewChild('treelazyLoad') treelazyLoad;

  data = [
    {
      name: 'domain 1',
      workspaces: [
        {
          name: 'workspace 1',
          workflows: [
            {
              workflowName: 'workflow 1',
            },
          ],
        },
      ],
    },
  ];
  treeControl: NestedTreeControl<any>;

  dataLazySubject = new BehaviorSubject([]);
  treeLazyControl: NestedTreeControl<any>;

  dataSelect = [
    {
      name: 'domain 1',
      workspaces: [
        {
          name: 'workspace 1',
          workflows: [
            {
              workflowName: 'workflow 1',
            },
            {
              workflowName: 'workflow 2',
            },
          ],
        },
      ],
    },
    {
      name: 'domain 2',
      workspaces: [
        {
          name: 'workspace 2',
          workflows: [
            {
              workflowName: 'workflow 3',
            },
            {
              workflowName: 'workflow 4',
            },
          ],
        },
        {
          name: 'workspace 3',
          workflows: [],
        },
      ],
    },
  ];

  constructor() {
    this.treeControl = new NestedTreeControl(this._getChildren);
    this.treeLazyControl = new NestedTreeControl(this._getChildren);
  }

  ngOnInit() {
    setTimeout(() => {
      this.dataLazySubject.next([
        {
          name: 'domain lazy',
          workspaces: new BehaviorSubject([]),
        },
      ]);
    });
  }

  hasChildren(node: any) {
    return !!this._getChildren(node);
  }

  onChildToggle(level: number, node: any) {
    if (this.treeLazyControl.isExpanded(node)) {
      switch (level) {
        case 0:
          of([
            {
              name: 'workspace lazy',
              workflows: new BehaviorSubject([]),
            },
          ]).pipe(
            delay(500),
          ).subscribe((data) => {
            node.workspaces.next(data);
            this.treelazyLoad.selectControl.refreshSelectState(node);
          });
          break;
        case 1:
          of([
            {
              workflowName: 'workflow lazy 1',
            },
            {
              workflowName: 'workflow lazy 2',
            },
          ]).pipe(
            delay(500),
          ).subscribe((data) => {
            node.workflows.next(data);
            this.treelazyLoad.selectControl.refreshSelectState(node);
          });
          break;
        default:
          return;
      }
    }
  }

  private _getChildren(node: any) {
    return node.workspaces || node.workflows;
  }
}
