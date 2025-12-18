import {
  Directive,
  Input,
  OnChanges,
  SimpleChanges,
  HostBinding,
  HostListener,
  ElementRef,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[suiBtn]',
})
export class BtnDirective implements OnChanges {
  @HostBinding('class.sui-btn') hostClass = true;
  @Input() suiBtn: string;
  @Input() set size(size: string) {
    const classList = this.el.nativeElement.classList;
    ['sm', 'md', 'lg'].forEach((_size) => {
      if (classList.contains(`sui-btn-${_size}`)) {
        classList.remove(`sui-btn-${_size}`);
      }
    });
    this.el.nativeElement.classList.add(`sui-btn-${size}`);
  }

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent): void {
    this.ripple(event.offsetX, event.offsetY);
  }

  constructor(
    private el: ElementRef,
    private render: Renderer2,
  ) {
    this.el.nativeElement.classList.add('sui-btn-md');
  }

  ngOnChanges(changes: SimpleChanges) {
    const {suiBtn: suiBtnChange} = changes;
    if (suiBtnChange.currentValue) {
      this.el.nativeElement.classList.add(`sui-btn-${suiBtnChange.currentValue}`);
    }
  }

  private ripple(x: number, y: number) {
    const btnRipple = document.createElement('span');
    this.render.addClass(btnRipple, 'sui-btn-ripple');
    this.render.addClass(btnRipple, 'sui-btn-ripple-color');
    this.render.setStyle(btnRipple, 'top', y + 'px');
    this.render.setStyle(btnRipple, 'left', x + 'px');
    this.render.appendChild(this.el.nativeElement, btnRipple);
    setTimeout(() => {
      this.render.removeChild(this.el.nativeElement, btnRipple);
    }, 400);
  }
}
