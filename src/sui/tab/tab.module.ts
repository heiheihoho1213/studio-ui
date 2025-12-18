import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortalModule } from '@angular/cdk/portal';
import { IconModule } from '../icon/icon.module';

import { TabComponent } from './tab.component';
import { TabGroupComponent } from './tab-group.component';
import { TabLabelDirective } from './tab-label.directive';
import { TabTitleDirective } from './tab-title.directive';
import { TabPaneDirective } from './tab-pane.directive';

export * from './tab.component';
export * from './tab-group.component';
export * from './tab-label.directive';
export * from './tab-pane.directive';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    PortalModule,
    IconModule,
  ],
  declarations: [
    TabComponent,
    TabGroupComponent,
    TabLabelDirective,
    TabTitleDirective,
    TabPaneDirective,
  ],
  exports: [
    TabComponent,
    TabGroupComponent,
    TabLabelDirective,
    TabTitleDirective,
    TabPaneDirective,
  ],
})
export class TabModule { }
