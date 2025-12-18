import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OverlayModule } from '@angular/cdk/overlay';

import { MenuComponent } from './menu.component';
import { MenuItemComponent } from './menu-item.component';
import { MenuTriggerDirective } from './menu-trigger.directive';

export * from './menu.component';
export * from './menu-item.component';
export * from './menu-trigger.directive';

@NgModule({
  imports: [
    CommonModule,
    OverlayModule,
  ],
  declarations: [
    MenuComponent,
    MenuItemComponent,
    MenuTriggerDirective,
  ],
  exports: [
    MenuComponent,
    MenuItemComponent,
    MenuTriggerDirective,
  ],
})
export class MenuModule { }
