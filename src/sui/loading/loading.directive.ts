import {
  Directive,
  ElementRef,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';

@Directive({
  selector: '[suiLoading]',
})
export class LoadingDirective implements OnChanges {
  @Input() suiLoading;
  @Input() suiLoadingHeight;

  constructor(private elementRef: ElementRef) {
    const hostPosition = this.elementRef.nativeElement.style.position;
    if (hostPosition !== 'absolute' || hostPosition !== 'relative') {
      this.elementRef.nativeElement.style.position = 'relative';
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    const {
      suiLoading: loadingChanges,
    } = changes;

    if (loadingChanges) {
      if (loadingChanges.currentValue) {
        this.showLoading();
      } else {
        this.hideLoading();
      }
    }
  }

  showLoading() {
    // 创建loading svg icon
    const loadingIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const loadingIconUse: SVGUseElement = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    loadingIconUse.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', '#loading');
    loadingIcon.classList.add('sui-rotate');
    loadingIcon.classList.add('sui-loading');
    loadingIcon.appendChild(loadingIconUse);

    // 创建icon的外部容器用于布局
    const container = document.createElement('div');
    container.classList.add('sui-loading-container');
    container.appendChild(loadingIcon);
    if (this.suiLoadingHeight) {
      container.style.height = this.suiLoadingHeight;
    }

    this.elementRef.nativeElement.appendChild(container);
    this.elementRef.nativeElement.classList.add('sui-loading-active');
  }

  hideLoading() {
    const container = this.elementRef.nativeElement.querySelector('.sui-loading-container');
    if (container) {
      this.elementRef.nativeElement.removeChild(container);
      this.elementRef.nativeElement.classList.remove('sui-loading-active');
    }
  }
}
