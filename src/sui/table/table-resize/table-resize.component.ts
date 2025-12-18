import {
  Component,
  OnInit,
  HostBinding,
  HostListener,
  ElementRef,
  Renderer2,
} from '@angular/core';

import { TableResizeService } from '../table-service/table-resize.service';

@Component({
  selector: 'sui-table-resize',
  template: '<div></div>',
})
export class TableResizeComponent implements OnInit {
  @HostBinding('class.sui-table-resize') hostClass = true;

  parentElement: HTMLElement;
  resizing = false;
  fromX = 0;
  toX = 0;

  constructor(
    private ele: ElementRef,
    private render: Renderer2,
    private tableResize: TableResizeService,
  ) { }

  @HostListener('mousedown', ['$event'])
  startResizing(event: MouseEvent) {
    event.stopPropagation();
    this.resizing = true;
    this.fromX = event.clientX;
    this.addResizeListener();
  }

  addResizeListener() {
    document.addEventListener('mousemove', this.onResizing.bind(this));
    document.addEventListener('mouseup', this.finishResizing.bind(this));
  }

  removeResizeListener() {
    document.removeEventListener('mousemove', this.onResizing.bind(this));
    document.removeEventListener('mouseup', this.finishResizing.bind(this));
  }

  onResizing(event: MouseEvent) {
    if (this.resizing) {
      this.toX = event.clientX;
      const element: HTMLElement = this.ele.nativeElement;
      this.tableResize.resize(element.parentElement, this.toX - this.fromX);
      this.fromX = this.toX;
    }
  }

  finishResizing(event: MouseEvent) {
    if (this.resizing) {
      this.resizing = false;
      this.toX = event.clientX;
      const element: HTMLElement = this.ele.nativeElement;
      this.tableResize.resize(element.parentElement, this.toX - this.fromX);
      this.removeResizeListener();
    }
  }

  ngOnInit() {
    const element: HTMLElement = this.ele.nativeElement;
    this.parentElement = element.parentElement;
    this.render.setStyle(this.parentElement, 'position', 'relative');
  }

}
