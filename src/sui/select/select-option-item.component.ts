import {
  Component,
  HostListener,
  HostBinding,
  Input,
  OnInit,
} from '@angular/core';

import { SelectStoreService } from './select-store.service';

import { SelectOptionComponent } from './select-option.component';

@Component({
  selector: 'sui-select-option-item',
  templateUrl: './select-option-item.component.html',
})
export class SelectOptionItemComponent implements OnInit {
  @HostBinding('class.sui-select-option') hostClass = true;
  @HostBinding('class.sui-select-option-disabled') get optionState() {
    return this.selectOption && this.selectOption.disabled;
  }

  @Input() selectOption: SelectOptionComponent;

  @HostListener('click', ['$event']) clickHandler(event: MouseEvent) {
    event.preventDefault();
    if (!this.selectOption.disabled) {
      this.store.toggleSelect(this.selectOption.option);
    }
  }

  constructor(
    private store: SelectStoreService,
  ) { }

  ngOnInit() {
  }

}
