import {
  Component,
  OnInit,
  ChangeDetectorRef,
} from '@angular/core';
import {AnimationEvent} from '@angular/animations';
import {
  animate,
  state,
  style,
  transition,
  trigger,
  AnimationTriggerMetadata,
} from '@angular/animations';
import {
  ConnectionPositionPair,
} from '@angular/cdk/overlay';
import {Observable, Subject} from 'rxjs';

import { Placement } from '../shared/shared';

export type TooltipVisibility = 'initial' | 'visible' | 'hidden';

@Component({
  selector: 'sui-tooltip',
  templateUrl: './tooltip.component.html',
  animations: [
    trigger('state', [
      state('initial, void, hidden', style({transform: 'scale(0)'})),
      state('visible', style({transform: 'scale(1)'})),
      transition('* => visible', animate('100ms cubic-bezier(0.0, 0.0, 0.2, 1)')),
      transition('* => hidden', animate('100ms cubic-bezier(0.4, 0.0, 1, 1)')),
    ]),
  ],
})
export class TooltipComponent implements OnInit {
  message: string;
  visibility: TooltipVisibility = 'initial';
  tooltipClass: string|string[]|Set<string>|{[key: string]: any};
  transformOrigin: 'top' | 'bottom' | 'left' | 'right' = 'bottom';

  private placement: Placement;
  private readonly onHide: Subject<any> = new Subject();

  constructor(
    private changeDetectorRef: ChangeDetectorRef,
  ) { }

  ngOnInit() {
  }

  show(placement: Placement): void {
    this.placement = placement;
    setTimeout(() => {
      this.visibility = 'visible';
      this.markForCheck();
    });
  }

  hide(): void {
    setTimeout(() => {
      this.visibility = 'hidden';
      this.markForCheck();
    });
  }

  isVisible(): boolean {
    return this.visibility === 'visible';
  }

  setTransformOrigin(overlayPosition: ConnectionPositionPair) {
    const axis = (this.placement.startsWith('top') || this.placement.startsWith('bottom')) ? 'Y' : 'X';
    const direction = axis === 'X' ? overlayPosition.originX :  overlayPosition.originY;

    if (direction === 'top') {
      this.transformOrigin = 'bottom';
    } else if (direction === 'bottom') {
      this.transformOrigin = 'top';
    } else if (direction === 'start') {
      this.transformOrigin = 'right';
    } else if (direction === 'end') {
      this.transformOrigin = 'left';
    }
  }

  afterHidden(): Observable<void> {
    return this.onHide.asObservable();
  }

  animationDone(event: AnimationEvent): void {
    const toState = event.toState as TooltipVisibility;

    if (toState === 'hidden' && !this.isVisible()) {
      this.onHide.next();
    }
  }

  markForCheck(): void {
    this.changeDetectorRef.markForCheck();
  }
}
