import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconModule } from '../icon/icon.module';
import { OverlayModule } from '@angular/cdk/overlay';

import { SidenavComponent } from './sidenav.component';
import { SidenavItemGroupComponent } from './sidenav-item-group.component';
import { SidenavItemComponent } from './sidenav-item.component';
import { SidenavSubmenuComponent } from './sidenav-submenu.component';
import { SidenavRouterHandler } from './sidenav-state.service';

export * from './sidenav.component';
export * from './sidenav-item-group.component';
export * from './sidenav-item.component';
export * from './sidenav-submenu.component';
export * from './sidenav-state.service';

@NgModule({
  imports: [
    CommonModule,
    OverlayModule,
    IconModule,
  ],
  declarations: [
    SidenavComponent,
    SidenavItemGroupComponent,
    SidenavItemComponent,
    SidenavSubmenuComponent,
  ],
  providers: [
    SidenavRouterHandler,
  ],
  exports: [
    SidenavComponent,
    SidenavItemGroupComponent,
    SidenavItemComponent,
    SidenavSubmenuComponent,
  ],
})
export class SidenavModule { }
