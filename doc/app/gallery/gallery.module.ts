import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import {
  SuiModule,
} from 'studio-ui';

import { GalleryComponent } from './gallery.component';
import { GalleryRoutingModule } from './gallery-routing.module';
import { GaIconComponent } from './ga-icon/ga-icon.component';
import { GaDashboardComponent } from './ga-dashboard/ga-dashboard.component';
import { GaPopoverComponent } from './ga-popover/ga-popover.component';
import { GaButtonComponent } from './ga-button/ga-button.component';
import { GaDropdownComponent } from './ga-dropdown/ga-dropdown.component';
import { GaSearchComponent } from './ga-search/ga-search.component';
import { GaSelectComponent } from './ga-select/ga-select.component';
import {
  GaModalComponent,
  GaModalHelloComponent,
  GaModalScrollableComponent,
  GaModalMultipleComponent,
  GaModalWithCloseCallbackComponent,
  GaModalWithDataComponent,
  GaModalWithInjectorComponent,
  GaModalWithCloseConfirmComponent,
} from './ga-modal/ga-modal.component';
import { GaBreadcrumbComponent } from './ga-breadcrumb/ga-breadcrumb.component';
import {
  GaTabComponent,
  GaCustomTabComponent,
} from './ga-tab/ga-tab.component';
import { GaDatepickerComponent } from './ga-datepicker/ga-datepicker.component';
import { GaTimepickerComponent } from './ga-timepicker/ga-timepicker.component';
import { GaTableComponent } from './ga-table/ga-table.component';
import { GaTableSublistComponent } from './ga-table/ga-table-sublist/ga-table-sublist.component';
import { GaTableIdComponent } from './ga-table/ga-table-id/ga-table-id.component';
import { GaLoadingComponent } from './ga-loading/ga-loading.component';
import { GaFormComponent } from './ga-form/ga-form.component';
import { GaTooltipComponent } from './ga-tooltip/ga-tooltip.component';
import { GaMessageComponent } from './ga-message/ga-message.component';
import { GaTreeComponent } from './ga-tree/ga-tree.component';
import { GaStepsComponent } from './ga-steps/ga-steps.component';
import { GaMenuComponent } from './ga-menu/ga-menu.component';
import { GaSidenavComponent } from './ga-sidenav/ga-sidenav.component';
import { GaPropertyComponent } from './ga-property/ga-property.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SuiModule,
    GalleryRoutingModule,
  ],
  declarations: [
    GalleryComponent,
    GaIconComponent,
    GaDashboardComponent,
    GaDatepickerComponent,
    GaPopoverComponent,
    GaButtonComponent,
    GaDropdownComponent,
    GaSearchComponent,
    GaSelectComponent,
    GaModalComponent,
    GaModalHelloComponent,
    GaModalScrollableComponent,
    GaModalMultipleComponent,
    GaModalWithCloseCallbackComponent,
    GaModalWithDataComponent,
    GaModalWithInjectorComponent,
    GaModalWithCloseConfirmComponent,
    GaBreadcrumbComponent,
    GaTabComponent,
    GaCustomTabComponent,
    GaTimepickerComponent,
    GaTableComponent,
    GaTableSublistComponent,
    GaTableIdComponent,
    GaLoadingComponent,
    GaFormComponent,
    GaTooltipComponent,
    GaMessageComponent,
    GaTreeComponent,
    GaStepsComponent,
    GaMenuComponent,
    GaSidenavComponent,
    GaPropertyComponent,
  ],
  providers: [

  ],
  entryComponents: [
    GaModalHelloComponent,
    GaModalScrollableComponent,
    GaModalMultipleComponent,
    GaModalWithCloseCallbackComponent,
    GaModalWithDataComponent,
    GaModalWithInjectorComponent,
    GaModalWithCloseConfirmComponent,
    GaCustomTabComponent,
  ],
})
export class GalleryModule { }
