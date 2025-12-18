import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OverlayModule } from '@angular/cdk/overlay';

import { DropdownComponent } from './dropdown.component';
import { DropdownItemComponent } from './dropdown-item.component';
import { DropdownTriggerDirective } from './dropdown-trigger.directive';

export * from './dropdown.component';
export * from './dropdown-item.component';
export * from './dropdown-trigger.directive';

@NgModule({
  imports: [
    CommonModule,
    OverlayModule,
  ],
  declarations: [
    DropdownComponent,
    DropdownItemComponent,
    DropdownTriggerDirective,
  ],
  exports: [
    DropdownComponent,
    DropdownItemComponent,
    DropdownTriggerDirective,
  ],
})
export class DropdownModule { }
