import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { async, ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Router } from '@angular/router';
import { OverlayModule } from '@angular/cdk/overlay';
import { By } from '@angular/platform-browser';
import { of } from 'rxjs';

import { SidenavComponent } from './sidenav.component';
import { SidenavSubmenuComponent } from './sidenav-submenu.component';
import { SidenavItemComponent } from './sidenav-item.component';
import { SidenavStateService, SidenavRouterHandler } from './sidenav-state.service';

class RouterStub {
  events = of();
  isActive() {
    return true;
  }
  navigateByUrl() {}
}

@Component({
  template: `
  <sui-sidenav selectedKey="user" [routeHandler]="true" (selectChange)="selectChange($event)">
    <sui-sidenav-item icon="user" key="user">
      user
    </sui-sidenav-item>
    <sui-sidenav-submenu icon="user-group" sidenavTitle="group" key="/test">
      <sui-sidenav-item key="/test/role">
        role
      </sui-sidenav-item>
      <sui-sidenav-item key="/test/group">
        group
      </sui-sidenav-item>
    </sui-sidenav-submenu>
  </sui-sidenav>
  `,
})
class TestComponent {}

describe('SidenavComponent', () => {
  let component: SidenavComponent;
  let testComponent: TestComponent;
  let fixture: ComponentFixture<TestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [
        NoopAnimationsModule,
        OverlayModule,
      ],
      declarations: [
        TestComponent,
        SidenavComponent,
        SidenavSubmenuComponent,
        SidenavItemComponent,
      ],
    })
    .overrideComponent(SidenavComponent, {
      set: {
        providers: [
          {
            provide: Router,
            useClass: RouterStub,
          },
          SidenavRouterHandler,
          SidenavStateService,
        ],
      },
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestComponent);
    testComponent = fixture.componentInstance;
    component = fixture.debugElement.query(By.directive(SidenavComponent)).componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(component.handlerType).toEqual('route');
    expect(component.selectedKey).toEqual('user');
  });

  it('should toggle collapse', () => {
    component.toggle();
    expect(component.collapsed).toEqual(true);
  });
});
