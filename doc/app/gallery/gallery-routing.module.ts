import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { GalleryComponent } from './gallery.component';
import { GaButtonComponent } from './ga-button/ga-button.component';
import { GaDashboardComponent } from './ga-dashboard/ga-dashboard.component';
import { GaDropdownComponent } from './ga-dropdown/ga-dropdown.component';
import { GaIconComponent } from './ga-icon/ga-icon.component';
import { GaPopoverComponent } from './ga-popover/ga-popover.component';
import { GaSearchComponent } from './ga-search/ga-search.component';
import { GaSelectComponent } from './ga-select/ga-select.component';
import { GaModalComponent } from './ga-modal/ga-modal.component';
import { GaBreadcrumbComponent } from './ga-breadcrumb/ga-breadcrumb.component';
import { GaTabComponent } from './ga-tab/ga-tab.component';
import { GaDatepickerComponent } from './ga-datepicker/ga-datepicker.component';
import { GaTimepickerComponent } from './ga-timepicker/ga-timepicker.component';
import { GaTableComponent } from './ga-table/ga-table.component';
import { GaLoadingComponent } from './ga-loading/ga-loading.component';
import { GaMessageComponent } from './ga-message/ga-message.component';
import { GaFormComponent } from './ga-form/ga-form.component';
import { GaTooltipComponent } from './ga-tooltip/ga-tooltip.component';
import { GaTreeComponent } from './ga-tree/ga-tree.component';
import { GaStepsComponent } from './ga-steps/ga-steps.component';
import { GaMenuComponent } from './ga-menu/ga-menu.component';
import { GaSidenavComponent } from './ga-sidenav/ga-sidenav.component';
import { GaPropertyComponent } from './ga-property/ga-property.component';

const routes: Routes = [
  {
    path: '',
    component: GalleryComponent,
    children: [
      {
        path: '',
        component: GaDashboardComponent,
      },
      {
        path: 'breadcrumb',
        component: GaBreadcrumbComponent,
      },
      {
        path: 'button',
        component: GaButtonComponent,
      },
      {
        path: 'datepicker',
        component: GaDatepickerComponent,
      },
      {
        path: 'dropdown',
        component: GaDropdownComponent,
      },
      {
        path: 'form',
        component: GaFormComponent,
      },
      {
        path: 'icon',
        component: GaIconComponent,
      },
      {
        path: 'loading',
        component: GaLoadingComponent,
      },
      {
        path: 'menu',
        component: GaMenuComponent,
      },
      {
        path: 'message',
        component: GaMessageComponent,
      },
      {
        path: 'modal',
        component: GaModalComponent,
      },
      {
        path: 'popover',
        component: GaPopoverComponent,
      },
      {
        path: 'property',
        component: GaPropertyComponent,
      },
      {
        path: 'search',
        component: GaSearchComponent,
      },
      {
        path: 'select',
        component: GaSelectComponent,
      },
      {
        path: 'sidenav',
        component: GaSidenavComponent,
      },
      {
        path: 'steps',
        component: GaStepsComponent,
      },
      {
        path: 'tab',
        component: GaTabComponent,
      },
      {
        path: 'table',
        component: GaTableComponent,
      },
      {
        path: 'timepicker',
        component: GaTimepickerComponent,
      },
      {
        path: 'tooltip',
        component: GaTooltipComponent,
      },
      {
        path: 'tree',
        component: GaTreeComponent,
      },
    ],
  },
];

@NgModule({
  imports: [
    RouterModule.forChild([
      {
        path: 'gallery',
        children: routes,
      },
    ]),
  ],
  exports: [
    RouterModule,
  ],
})
export class GalleryRoutingModule { }
