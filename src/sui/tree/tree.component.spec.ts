import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { NestedTreeControl } from '@angular/cdk/tree';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { of as observableOf } from 'rxjs';

import { FormModule } from '../form/form.module';
import {
  TreeComponent,
  TreeNodeDirective,
  TreeNodeDefDirective,
  TreeNodeOutletDirective,
  TreeNodeToggleDirective,
  TreeSelectComponent,
} from './tree.module';

@Component({
  template: `
    <sui-tree [dataSource]="dataSource" [treeControl]="treeControl">
      <sui-tree-node *suiTreeNodeDef="let node">
        <sui-tree-select></sui-tree-select>
        {{node.name}}
        <div class="sui-tree-node-outlet">
          <ng-container suiTreeNodeOutlet></ng-container>
        </div>
      </sui-tree-node>
    </sui-tree>
  `,
})
class TestTreeComponent {
  treeControl = new NestedTreeControl(this.getChildren);

  dataSource = [
    {
      name: 'domain 1',
      nodes: [
        {
          name: 'project 1',
        },
        {
          name: 'project 2',
        },
      ],
    },
  ];

  getChildren(data) {
    return data.nodes || [];
  }
}

describe('TreeComponent', () => {
  let testComponent: TestTreeComponent;
  let component: TreeComponent<any>;
  let fixture: ComponentFixture<TestTreeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [
        FormsModule,
        FormModule,
      ],
      declarations: [
        TreeComponent,
        TestTreeComponent,
        TreeNodeDirective,
        TreeNodeDefDirective,
        TreeNodeOutletDirective,
        TreeNodeToggleDirective,
        TreeSelectComponent,
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestTreeComponent);
    testComponent = fixture.componentInstance;
    component = fixture.debugElement.children[0].componentInstance;
    fixture.detectChanges();
  });

  it('should handle select', () => {
    const nodes = fixture.debugElement.queryAll(By.css('sui-tree-node'));
    const rootNodeSelect = nodes[0].children[0].componentInstance;
    const childNodeSelect = nodes[1].children[0].componentInstance;

    // select the root node, all children should be selected
    testComponent.dataSource[0]['selected'] = true;
    rootNodeSelect.onSelected();
    expect(testComponent.dataSource[0].nodes[0]['selected']).toEqual(true);
    expect(testComponent.dataSource[0].nodes[1]['selected']).toEqual(true);

    // deselect a children, the root node should be half selected
    testComponent.dataSource[0].nodes[0]['selected'] = false;
    childNodeSelect.onSelected();
    expect(testComponent.dataSource[0]['selected']).toEqual(false);
    expect(testComponent.dataSource[0]['halfSelected']).toEqual(true);
  });
});
