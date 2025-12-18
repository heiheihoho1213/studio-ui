
import {first} from 'rxjs/operators';
import {
  Directive,
  AfterViewInit,
  OnDestroy,
  Input,
  ElementRef,
  ViewContainerRef,
  Renderer2,
  NgZone,
} from '@angular/core';
import {
  Overlay,
  OverlayConnectionPosition,
  OverlayRef,
  OverlayConfig,
  ConnectionPositionPair,
} from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { merge } from 'rxjs';


import {
  Placement,
  POSITION_MAP,
  DEFAULT_POPOVER_POSITIONS,
} from '../shared/shared';
import { TooltipComponent } from './tooltip.component';

@Directive({
  selector: '[suiTooltip]',
})
export class TooltipDirective implements AfterViewInit, OnDestroy {
  overlayRef: OverlayRef | null;
  tooltipInstance: TooltipComponent | null;

  private _placement: Placement = 'top';
  @Input('suiTooltipPlacement')
  get placement(): Placement { return this._placement; }
  set placement(value: Placement) {
    if (value !== this._placement) {
      this._placement = value;

      if (this.tooltipInstance) {
        this.disposeTooltip();
      }
    }
  }

  private _message = '';
  @Input('suiTooltip')
  get message() { return this._message; }
  set message(value: string) {
    this._message = value != null ? `${value}`.trim() : '';

    if (!this._message && this.isTooltipVisible()) {
      this.hide();
    } else {
      this.updateTooltipMessage();
    }
  }

  private _tooltipClass: string|string[]|Set<string>|{[key: string]: any};
  @Input('suiTooltipClass')
  get tooltipClass() { return this._tooltipClass; }
  set tooltipClass(value: string|string[]|Set<string>|{[key: string]: any}) {
    this._tooltipClass = value;
    if (this.tooltipInstance) {
      this.setTooltipClass(this._tooltipClass);
    }
  }

  constructor(
    private overlay: Overlay,
    private elementRef: ElementRef,
    private viewContainerRef: ViewContainerRef,
    private renderer: Renderer2,
    private ngZone: NgZone,
  ) {}

  ngAfterViewInit() {
    this.renderer.listen(this.elementRef.nativeElement, 'mouseenter', () => this.show());
    this.renderer.listen(this.elementRef.nativeElement, 'mouseleave', () => this.hide());
  }

  ngOnDestroy() {
    if (this.tooltipInstance) {
      this.disposeTooltip();
    }
  }

  show() {
    if (!this.message) {
      return;
    }

    if (!this.tooltipInstance) {
      this.createTooltip();
    }

    this.setTooltipClass(this._tooltipClass);
    this.updateTooltipMessage();
    this.tooltipInstance.show(this._placement);
  }

  hide() {
    if (this.tooltipInstance) {
      this.tooltipInstance.hide();
    }
  }

  isTooltipVisible(): boolean {
    return !!this.tooltipInstance && this.tooltipInstance.isVisible();
  }

  private createTooltip(): void {
    const overlayRef = this.createOverlay();
    const portal = new ComponentPortal(TooltipComponent, this.viewContainerRef);

    this.tooltipInstance = overlayRef.attach(portal).instance;

    // Dispose of the tooltip when the overlay is detached.
    merge(this.tooltipInstance.afterHidden(), overlayRef.detachments()).subscribe(() => {
      // Check first if the tooltip has already been removed through this components destroy.
      if (this.tooltipInstance) {
        this.disposeTooltip();
      }
    });
  }

  private createOverlay(): OverlayRef {
    const position = POSITION_MAP[this.placement];
    const strategy = this.overlay
      .position()
      .flexibleConnectedTo(this.elementRef)
      .setOrigin(this.elementRef)
      .withPositions([position, ...DEFAULT_POPOVER_POSITIONS])
      .withFlexibleDimensions(false);

    strategy.positionChanges.subscribe(change => {
      if (this.tooltipInstance) {
        this.tooltipInstance.setTransformOrigin(change.connectionPair);
      }
    });

    const config = new OverlayConfig({
      positionStrategy: strategy,
    });

    this.overlayRef = this.overlay.create(config);

    return this.overlayRef;
  }

  private updateTooltipMessage() {
    // Must wait for the message to be painted to the tooltip so that the overlay can properly
    // calculate the correct positioning based on the size of the text.
    if (this.tooltipInstance) {
      this.tooltipInstance.message = this.message;
      this.tooltipInstance.markForCheck();

      this.ngZone.onMicrotaskEmpty.asObservable().pipe(first()).subscribe(() => {
        if (this.tooltipInstance) {
          this.overlayRef.updatePosition();
        }
      });
    }
  }

  private disposeTooltip(): void {
    if (this.overlayRef) {
      this.overlayRef.dispose();
      this.overlayRef = null;
    }

    this.tooltipInstance = null;
  }

  private setTooltipClass(tooltipClass: string|string[]|Set<string>|{[key: string]: any}) {
    if (this.tooltipInstance) {
      this.tooltipInstance.tooltipClass = tooltipClass;
      this.tooltipInstance.markForCheck();
    }
  }

}
