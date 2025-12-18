import { Component, Input } from '@angular/core';

@Component({
  selector: 'sui-form-item',
  template: '<ng-content></ng-content>',
})
export class FormItemComponent {
  @Input() label: string;
  @Input() labelFlex: number;
  @Input() inputFlex: number;
}
