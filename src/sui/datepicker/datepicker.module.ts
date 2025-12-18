import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OverlayModule } from '@angular/cdk/overlay';
import { PortalModule } from '@angular/cdk/portal';
import { I18nModule } from '../i18n/i18n.module';
import { IconModule } from '../icon/icon.module';
import { CalendarModule } from '../calendar/calendar.module';
import { TimepickerModule } from '../timepicker/timepicker.module';

import { DatepickerComponent } from './datepicker.component';
import { DatepickerContentDirective } from './datepicker-content.directive';

export * from './datepicker.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    OverlayModule,
    PortalModule,
    I18nModule,
    IconModule,
    CalendarModule,
    TimepickerModule,
  ],
  declarations: [
    DatepickerComponent,
    DatepickerContentDirective,
  ],
  exports: [
    DatepickerComponent,
    DatepickerContentDirective,
  ],
})
export class DatepickerModule { }
