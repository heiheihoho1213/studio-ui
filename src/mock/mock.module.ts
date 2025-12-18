import { NgModule } from '@angular/core';

import {
  SelectComponent,
  InputComponent,
  InputNumberComponent,
  FormItemComponent,
  CheckboxComponent,
  CheckboxGroupComponent,
  CheckboxItemComponent,
  RadioGroupComponent,
  RadioItemComponent,
  SelectOptionComponent,
  TextareaComponent,
} from './form/index';
import { TabPaneDirective } from './tab-pane.directive';
import { SearchComponent } from './search.component';
import { SelectOptionFilterPipeStub } from './select-option-filter.pipe';
import { DefaultPipeStub } from './default.pipe';
import { TranslatePipeStub } from './i18n/index';
import { TimepickerComponent } from './timepicker.component';

@NgModule({
  declarations: [
    DefaultPipeStub,
    SelectComponent,
    InputComponent,
    InputNumberComponent,
    TextareaComponent,
    FormItemComponent,
    CheckboxComponent,
    CheckboxGroupComponent,
    CheckboxItemComponent,
    RadioGroupComponent,
    RadioItemComponent,
    SelectOptionComponent,
    TabPaneDirective,
    TranslatePipeStub,
    TimepickerComponent,
    SearchComponent,
    SelectOptionFilterPipeStub,
  ],
  exports: [
    DefaultPipeStub,
    SelectComponent,
    InputComponent,
    InputNumberComponent,
    TextareaComponent,
    FormItemComponent,
    CheckboxComponent,
    CheckboxGroupComponent,
    CheckboxItemComponent,
    RadioGroupComponent,
    RadioItemComponent,
    SelectOptionComponent,
    TabPaneDirective,
    TranslatePipeStub,
    TimepickerComponent,
    SearchComponent,
    SelectOptionFilterPipeStub,
  ],
})
export class MockModule { }
