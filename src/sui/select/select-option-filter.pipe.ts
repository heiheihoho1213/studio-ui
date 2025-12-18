import { Pipe, PipeTransform } from '@angular/core';

import { SelectOptionComponent } from './select-option.component';

@Pipe({
  name: 'suiSelectOptionFilterPipe',
})
export class SelectOptionFilterPipe implements PipeTransform {

  transform(options: SelectOptionComponent[], filter: string, key: string): SelectOptionComponent[] {
    if (!filter) {
      return options;
    } else {
      const optionsArray = Array.from(options);
      if (key) {
        return optionsArray.filter((option) => {
          return option[key] && option[key].indexOf(filter) > -1;
        });
      } else {
        return optionsArray.filter((option) => {
          return option.value && option.value.indexOf(filter) > -1 || option.label && option.label.indexOf(filter) > -1;
        });
      }
    }
  }
}
