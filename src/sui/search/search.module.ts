import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IconModule } from '../icon/icon.module';

import { SearchComponent } from './search.component';

export * from './search.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IconModule,
  ],
  declarations: [
    SearchComponent,
  ],
  exports: [
    SearchComponent,
  ],
})
export class SearchModule { }
