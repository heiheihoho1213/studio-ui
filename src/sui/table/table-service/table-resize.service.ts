import { Injectable, EventEmitter } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { distinctUntilChanged } from 'rxjs/operators';
import map from 'lodash-es/map';

@Injectable()
export class TableResizeService {
  header: HTMLElement;
  rows: HTMLElement[] = [];
  widthChange = new EventEmitter();
  widthSubject = new BehaviorSubject<Array<number| string>>(null);

  constructor() {
    this.widthSubject.asObservable().pipe(
    distinctUntilChanged())
    .subscribe((width) => {
      this.setWidth(width);
    });
  }

  registerHeader(element: HTMLElement) {
    this.header = element;
    this.setWidth(this.widthSubject.getValue());
  }

  registerRow(element: HTMLElement) {
    this.rows.push(element);
    this.setWidth(this.widthSubject.getValue());
  }

  unregisterRow(element: HTMLElement) {
    const idx = this.rows.indexOf(element);
    this.rows.splice(idx, 1);
  }

  resize(element: HTMLElement, offset: number) {
    const headerNodes: NodeList = this.header.childNodes;
    const headerElements = map(headerNodes, (node) => <HTMLElement>node).filter((ele) => this.isTableCell(ele));
    const idx = headerElements.indexOf(element);
    if (idx === -1) {
      return;
    }

    const leftElements = [headerElements[idx]];
    const rightElements = [headerElements[idx + 1]];
    for (const row of this.rows) {
      const rowElements = map(row.childNodes, (node) => <HTMLElement>node).filter((ele) => this.isTableCell(ele));
      leftElements.push(rowElements[idx]);
      rightElements.push(rowElements[idx + 1]);
    }

    leftElements.forEach((ele: HTMLElement) => {
      const result = ele.offsetWidth + offset;
      ele.style.flex = 'none';
      ele.style.width = `${result}px`;
    });

    rightElements.forEach((ele: HTMLElement) => {
      const result = ele.offsetWidth - offset;
      ele.style.flex = 'none';
      ele.style.width = `${result}px`;
    });

    this.notifyWidthChange();
  }

  setWidth(width: Array<number | string>) {
    if (!Array.isArray(width)) {
      return;
    }

    if (this.header) {
      const headerElements = map(this.header.childNodes, (node) => <HTMLElement>node).filter((ele) => this.isTableCell(ele));
      if (headerElements.length === width.length) {
        for (const index in width) {
          if (width[index]) {
            headerElements[index].style.flex = 'none';
            headerElements[index].style.width = width[index].toString();
          }
        }
      }
    }

    if (this.rows && this.rows.length > 0) {
      this.rows.forEach((row) => {
        const rowElements = map(row.childNodes, (node) => <HTMLElement>node).filter((ele) => this.isTableCell(ele));
        if (rowElements.length === width.length) {
          for (const index in width) {
            if (width[index]) {
              rowElements[index].style.flex = 'none';
              rowElements[index].style.width = width[index].toString();
            }
          }
        }
      });
    }
  }

  notifyWidthChange() {
    const headerNodes: NodeList = this.header.childNodes;
    const headerElements = map(headerNodes, (node) => <HTMLElement>node).filter((ele) => this.isTableCell(ele));
    const width = headerElements.map((element: HTMLElement) => element.style['width']);
    this.widthSubject.next(width);
    this.widthChange.next(width);
  }

  resetWidth() {
    this.widthSubject.next(null);

    if (this.header) {
      const headerElements = map(this.header.childNodes, (node) => <HTMLElement>node).filter((ele) => this.isTableCell(ele));
      headerElements.forEach((ele) => {
        ele.style.width = '';
      });
    }

    if (this.rows && this.rows.length > 0) {
      this.rows.forEach((row) => {
        const rowElements = map(row.childNodes, (node) => <HTMLElement>node).filter((ele) => this.isTableCell(ele));
        rowElements.forEach((ele) => {
          ele.style.width = '';
        });
      });
    }
  }

  isTableCell(cell: HTMLElement) {
    if (cell.nodeType !== 1) {
      return false;
    }
    return true;
  }
}
