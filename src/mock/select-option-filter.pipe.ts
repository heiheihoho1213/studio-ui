import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'suiSelectOptionFilterPipe',
})
export class SelectOptionFilterPipeStub implements PipeTransform {
  transform(value) {
    return value;
  }
}
