import {
  NgZone,
  ChangeDetectorRef,
} from '@angular/core';
import {
  CdkOverlayOrigin,
  ConnectionPositionPair,
  ConnectedOverlayPositionChange,
 } from '@angular/cdk/overlay';
 import { BehaviorSubject } from 'rxjs';

import { POSITION_MAP, Placement } from './position-map';

export abstract class OverlayEntry {
  /**
   * entry是否显示
   */
  visible = new BehaviorSubject<boolean>(false);

  disabled = false;

  placement = new BehaviorSubject<Placement>(null);

  direction: string;

  overlayOrigin: CdkOverlayOrigin;

  positions: ConnectionPositionPair[] = [];

  constructor(
    protected ngZone: NgZone,
    protected cdr: ChangeDetectorRef,
  ) { }

  show() {
    if (this.disabled) {
      return;
    }

    this.visible.next(true);
  }

  hide() {
    this.visible.next(false);
  }

  /**
   * 设置entry的方向
   * @param  {Placement} placement
   */
  setPosition(placement: Placement) {}

  /**
   * cdk positionChange回调默认方法。
   * 寻找预定义的direction继承类设置方向方法
   * @param  {ConnectedOverlayPositionChange} event
   */
  onPositionChange(event: ConnectedOverlayPositionChange) {
    const pair: ConnectionPositionPair = event.connectionPair;
    const placement: Placement = Object.keys(POSITION_MAP).find((mapKey) => {
      const mapPair = POSITION_MAP[mapKey];
      return this.isPositionEqual(pair, mapPair);
    }) as Placement;
    if (placement && placement !== this.placement.getValue()) {
      this.placement.next(placement);
    }

    const direction = this.toDirection(placement);
    if (direction !== this.direction) {
      /**
       * Set direction to 'none' synchronously, then set it to real direction later.
       * Use the transition for animation.
       */
      this.ngZone.run(() => {
        this.direction = 'none';
        this.cdr.markForCheck();

        setTimeout(() => {
          this.direction = direction;
          this.cdr.detectChanges();
        });
      });
    }
  }

  /**
   * 判断两个position是否值相等
   * @param  {ConnectionPositionPair} p1
   * @param  {ConnectionPositionPair} p2
   */
  isPositionEqual(p1: ConnectionPositionPair, p2: ConnectionPositionPair) {
    const notEqualProperty = Object.getOwnPropertyNames(p1).find((property) => {
      return p1[property] !== p2[property];
    });

    return !notEqualProperty;
  }

  /**
   * 设置overlay origin, popup计算相对位置的元素
   * @param  {CdkOverlayOrigin} origin
   */
  setOverlayOrigin(origin: CdkOverlayOrigin) {
    this.overlayOrigin = origin;
  }

  /**
   * 获取方向，topRight -> top
   * @param  {Placement} camel
   */
  toDirection(camel: Placement) {
    return camel.split(/(?=[A-Z])/)[0];
  }

}
