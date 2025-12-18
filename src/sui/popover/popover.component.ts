import {
  Component,
  OnInit,
  ViewEncapsulation,
  HostBinding,
  Input,
  Output,
  EventEmitter,
  NgZone,
  ChangeDetectorRef,
  HostListener,
} from '@angular/core';
import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';

import {
  OverlayEntry,
  Placement,
  POSITION_MAP,
  DEFAULT_POPOVER_POSITIONS,
} from '../shared/shared';

@Component({
  selector: 'sui-popover',
  templateUrl: './popover.component.html',
  encapsulation: ViewEncapsulation.None,
  animations: [
    trigger('fadeAnimation', [
      state('void', style({ opacity: 0 })),
      state('true', style({ opacity: 1 })),
      state('false', style({ opacity: 0 })),
      transition('* => true', animate('150ms cubic-bezier(0.0, 0.0, 0.2, 1)')),
      transition('* => void', animate('150ms cubic-bezier(0.4, 0.0, 1, 1)')),
    ]),
  ],
})
export class PopoverComponent extends OverlayEntry implements OnInit {
  @HostBinding('class.sui-popover-container') hostClass = true;

  @Input('placement')
  set _placement(value: Placement) {
    this.placement.next(value);
  }
  @Input() trigger: 'hover' | 'click' = 'hover';
  @Input() customClass: string;

  classMap = {};
  hovered = false;

  get hasBackdrop() {
    return this.trigger === 'click';
  }

  constructor(
    protected ngZone: NgZone,
    protected cdr: ChangeDetectorRef,
  ) {
    super(ngZone, cdr);
  }

  ngOnInit() {
    this.placement.subscribe((placement) => {
      this.ngZone.run(() => {
        this.setClassMap(placement);
        this.cdr.markForCheck();
      });
    });
    this.setPosition(this.placement.getValue());
  }

  setPosition(placement: Placement) {
    placement = placement || 'top';
    this.positions = [POSITION_MAP[placement], ...DEFAULT_POPOVER_POSITIONS];
    this.setClassMap(placement);
  }

  setClassMap(placement: Placement) {
    this.classMap = {
      ['sui-popover']: true,
      [`sui-popover-placement-${placement}`]: true,
    };

    if (this.customClass) {
      this.classMap[this.customClass] = true;
    }
  }

  mouseenterFloat() {
    this.hovered = true;
  }

  mouseleaveFloat() {
    this.hovered = false;
    this.hide();
  }

}
