import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { async, ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Router } from '@angular/router';
import { OverlayModule } from '@angular/cdk/overlay';
import { By } from '@angular/platform-browser';
import { of } from 'rxjs';

import { SidenavComponent } from './sidenav.component';
import { SidenavSubmenuComponent } from './sidenav-submenu.component';
import { SidenavStateService, SidenavRouterHandler } from './sidenav-state.service';

class RouterStub {
  events = of();
  isActive() {
    return true;
  }
  navigateByUrl() {}
}

@Component({
  template: '',
})
// tslint:disable-next-line
class SidenavComponentStub {
  collapsed = false;
}

describe('SidenavSubmenuComponent', () => {
  let component: SidenavSubmenuComponent;
  let fixture: ComponentFixture<SidenavSubmenuComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [
        NoopAnimationsModule,
        OverlayModule,
      ],
      declarations: [
        SidenavSubmenuComponent,
      ],
      providers: [
        {
          provide: SidenavComponent,
          useClass: SidenavComponentStub,
        },
      ],
    })
    .overrideComponent(SidenavSubmenuComponent, {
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
    fixture = TestBed.createComponent(SidenavSubmenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should enter/leave submenu', fakeAsync(() => {
    spyOn(component, 'show');
    spyOn(component, 'hide');

    component.mouseenter();
    tick(200);
    expect(component.show).toHaveBeenCalled();

    component.visible.next(true);
    component.mouseleave();
    tick(200);
    expect(component.hide).toHaveBeenCalled();
  }));

  it('should enter/leave float' , () => {
    component.mouseenterFloat();
    expect(component.floatHovered).toEqual(true);

    component.mouseleaveFloat();
    expect(component.floatHovered).toEqual(false);
  });

  it('should toggle open', () => {
    component.key = 'test';
    component.toggleOpen();
    expect(component.open).toEqual(true);

    component.toggleOpen();
    expect(component.open).toEqual(false);
  });
});
