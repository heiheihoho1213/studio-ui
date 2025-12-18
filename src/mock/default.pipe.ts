import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'suiDefault',
})
export class DefaultPipeStub implements PipeTransform {
  transform(value) {
    return value;
  }
}
