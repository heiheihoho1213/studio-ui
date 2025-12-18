import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { PortalModule } from '@angular/cdk/portal';

import { TranslatePipeStub } from '../../mock';
import { TabPaneDirective } from './tab-pane.directive';
import { TabLabelDirective } from './tab-label.directive';
import { TabComponent } from './tab.component';
import { TabGroupComponent } from './tab-group.component';

@Component({
  template: '<div class="custom"></div>',
})
class CustomTabComponent {}

@Component({
  template: `
    <sui-tab-group
      [(selectedIndex)]="tabIndex"
      [customTabComponent]="customTabComponent"
      [maxCustomTabNumber]="maxCustomTabNumber"
    >
      <sui-tab>
        <ng-template sui-tab-label>
          <div id="testLabel"></div>
        </ng-template>
        <div id="testTab" *suiTabPane></div>
      </sui-tab>
      <sui-tab>
        <ng-template sui-tab-label>
          <div id="testLabel"></div>
        </ng-template>
        <div id="testTab" *suiTabPane></div>
      </sui-tab>
    </sui-tab-group>
  `,
})
class TestWrapperComponent {
  customTabComponent = CustomTabComponent;
  maxCustomTabNumber = 3;
  tabIndex = 0;
}

describe('TabGroupComponent', () => {
  let component: TabGroupComponent;
  let testComponent: TestWrapperComponent;
  let fixture: ComponentFixture<TestWrapperComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [
        FormsModule,
        PortalModule,
      ],
      declarations: [
        TabPaneDirective,
        TabLabelDirective,
        TabComponent,
        TabGroupComponent,
        TranslatePipeStub,
        CustomTabComponent,
        TestWrapperComponent,
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestWrapperComponent);
    testComponent = fixture.componentInstance;
    component = fixture.debugElement.children[0].componentInstance;
    fixture.detectChanges();
  });

  it('should create', fakeAsync(() => {
    expect(component).toBeTruthy();
    expect(component.allTabs.length).toEqual(2);
  }));

  it('should select tab', fakeAsync(() => {
    spyOn(component.selectedIndexChange, 'emit');
    component.selectTab(null, 0, true);
    expect(component.selectedIndexChange.emit).not.toHaveBeenCalled();

    component.selectTab(component.allTabs[1], 1, true);
    expect(component.selectedIndexChange.emit).not.toHaveBeenCalled();

    component.selectTab(component.allTabs[0], 0, false);
    expect(component.selectedIndexChange.emit).toHaveBeenCalledWith(0);
  }));

  it('should add/remove custom tab', fakeAsync(() => {
    component.addCustomTab();
    expect(component.allTabs.length).toEqual(3);
    expect(component.customTabs.length).toEqual(1);
    const customTab: TabComponent = component.customTabs.first;

    component.removeCustomTab(customTab);
    expect(component.allTabs.length).toEqual(2);
    expect(component.customTabs.length).toEqual(0);
  }));

  it('should edit custom tab', fakeAsync(() => {
    component.addCustomTab();
    const customTab: TabComponent = component.customTabs.first;

    component.editCustomTab(customTab);
    expect(customTab.editing).toEqual(true);

    component.cancelEditCustomTab(customTab);
    expect(customTab.editing).toEqual(false);
  }));

  it('should (not)allow add custom tab', fakeAsync(() => {
    // max number 2
    testComponent.maxCustomTabNumber = 2;
    fixture.detectChanges();
    expect(component.allowAddCustomTab).toEqual(true);
    component.addCustomTab();
    component.addCustomTab();
    expect(component.allowAddCustomTab).toEqual(false);
    component.removeCustomTab(component.customTabs.last);
    expect(component.allowAddCustomTab).toEqual(true);

    // no max number
    testComponent.maxCustomTabNumber = null;
    fixture.detectChanges();
    expect(component.allowAddCustomTab).toEqual(true);

    // no custom component
    testComponent.customTabComponent = null;
    fixture.detectChanges();
    expect(component.allowAddCustomTab).toEqual(false);
  }));
});
