import {
  Component,
  ElementRef,
  HostBinding,
  Input,
  Output,
} from '@angular/core';

@Component({
  selector: 'sui-step-item',
  templateUrl: './step-item.component.html',
})
export class StepItemComponent {
  @HostBinding('class.sui-step-item') true;
  @HostBinding('class.sui-step-active')
  get active() {
    return this.currentIndex === this.index;
  }

  @Input() currentIndex: number;

  index = 0;
  last = false;

  constructor() {
  }

}
