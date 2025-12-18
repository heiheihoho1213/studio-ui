import {
  Directive,
  OnInit,
  AfterViewInit,
  Input,
  ElementRef,
  Optional,
  Renderer2,
  HostBinding,
} from '@angular/core';
import { PopoverComponent } from './popover.component';

@Directive({
  selector: '[suiPopoverTrigger]',
})

export class PopoverTriggerDirective implements OnInit, AfterViewInit {
  @Input() suiPopoverTrigger: PopoverComponent;
  @HostBinding('class.sui-popover-open') popoverOpenClass;

  SHOW_HIDE_DELAY = 200;

  constructor(
    public elementRef: ElementRef,
    private renderer: Renderer2,
  ) {}

  ngOnInit() {
    this.suiPopoverTrigger.setOverlayOrigin(this);

    this.suiPopoverTrigger.visible
    .subscribe((visible: boolean) => {
      this.popoverOpenClass = visible;
    });
  }

  ngAfterViewInit() {
    if (this.suiPopoverTrigger.trigger === 'hover') {
      this.renderer.listen(this.elementRef.nativeElement, 'mouseenter', () => {
        this.show();
      });
      this.renderer.listen(this.elementRef.nativeElement, 'mouseleave', () => {
        setTimeout(() => {
          if (!this.suiPopoverTrigger.hovered) {
            this.hide();
          }
        }, this.SHOW_HIDE_DELAY);
      });
    } else if (this.suiPopoverTrigger.trigger === 'click') {
      this.renderer.listen(this.elementRef.nativeElement, 'click', (e) => {
        e.preventDefault();
        this.show();
      });
    }
  }

  show() {
    this.suiPopoverTrigger.show();
  }

  hide() {
    this.suiPopoverTrigger.hide();
  }
}
