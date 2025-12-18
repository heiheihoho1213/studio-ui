import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OverlayModule } from '@angular/cdk/overlay';

import { TooltipDirective } from './tooltip.directive';
import { TooltipComponent } from './tooltip.component';

export * from './tooltip.directive';
export * from './tooltip.component';

@NgModule({
  imports: [
    CommonModule,
    OverlayModule,
  ],
  declarations: [
    TooltipDirective,
    TooltipComponent,
  ],
  exports: [
    TooltipDirective,
    TooltipComponent,
  ],
  entryComponents: [
    TooltipComponent,
  ],
})
export class TooltipModule { }
