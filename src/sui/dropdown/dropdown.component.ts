import {
  Component,
  OnInit,
  ViewEncapsulation,
  Input,
  Output,
  EventEmitter,
  NgZone,
  ChangeDetectorRef,
} from '@angular/core';
import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';

import {
  Placement,
  OverlayEntry,
  DropdownAnimation,
  POSITION_MAP,
  DEFAULT_DROPDOWN_POSITIONS,
} from '../shared/shared';

@Component({
  selector: 'sui-dropdown',
  templateUrl: './dropdown.component.html',
  animations: [
    DropdownAnimation,
  ],
})
export class DropdownComponent extends OverlayEntry implements OnInit {
  @Input('placement')
  set _placement(value: Placement) {
    this.placement.next(value);
  }
  @Input() customClass: string;

  constructor(
    protected ngZone: NgZone,
    protected cdr: ChangeDetectorRef,
  ) {
    super(ngZone, cdr);
  }

  ngOnInit() {
    this.setPosition(this.placement.getValue());
  }

  clickDropdown($event) {
    $event.stopPropagation();
    this.hide();
  }

  setPosition(placement: Placement) {
    placement = placement || 'bottomLeft';
    this.positions = [POSITION_MAP[placement], ...DEFAULT_DROPDOWN_POSITIONS];
    this.direction = this.toDirection(placement);
  }
}
