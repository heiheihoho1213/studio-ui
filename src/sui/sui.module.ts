import { NgModule, ModuleWithProviders } from '@angular/core';

import { BreadcrumbModule } from './breadcrumb/breadcrumb.module';
import { BtnModule } from './btn/btn.module';
import { CalendarModule } from './calendar/calendar.module';
import { DatepickerModule } from './datepicker/datepicker.module';
import { DefaultModule } from './default/default.module';
import { DropdownModule } from './dropdown/dropdown.module';
import { FileDialogModule } from './file-dialog/file-dialog.module';
import { FormModule } from './form/form.module';
import { IconModule } from './icon/icon.module';
import { LoadingModule } from './loading/loading.module';
import { MenuModule } from './menu/menu.module';
import { MessageModule } from './message/message.module';
import { ModalModule } from './modal/modal.module';
import { PaginationModule } from './pagination/pagination.module';
import { PopoverModule } from './popover/popover.module';
import { PropertyModule } from './property/property.module';
import { SearchModule } from './search/search.module';
import { SelectModule } from './select/select.module';
import { SidenavModule } from './sidenav/sidenav.module';
import { StepsModule } from './steps/steps.module';
import { TableModule } from './table/table.module';
import { TabModule } from './tab/tab.module';
import { TimepickerModule } from './timepicker/timepicker.module';
import { TooltipModule } from './tooltip/tooltip.module';
import { TreeModule } from './tree/tree.module';

const Sui_MODULES = [
  BreadcrumbModule,
  BtnModule,
  CalendarModule,
  DatepickerModule,
  DefaultModule,
  DropdownModule,
  FileDialogModule,
  FormModule,
  IconModule,
  LoadingModule,
  MenuModule,
  MessageModule,
  ModalModule,
  PaginationModule,
  PopoverModule,
  PropertyModule,
  SearchModule,
  SelectModule,
  SidenavModule,
  StepsModule,
  TableModule,
  TabModule,
  TimepickerModule,
  TooltipModule,
  TreeModule,
];

@NgModule({
  imports: Sui_MODULES,
  exports: Sui_MODULES,
})
export class SuiModule {
  // For lazy load
  public static forRoot(): ModuleWithProviders<SuiModule> {
    return {
      ngModule: SuiModule,
    };
  }

  public static forChild(): ModuleWithProviders<SuiModule> {
    return {
      ngModule: SuiModule,
    };
  }
}
