import { TestBed, inject } from '@angular/core/testing';

import { TableResizeService } from './table-resize.service';

describe('TableResizeService', () => {
  const headerElement: HTMLElement = document.createElement('div');
  const rowElement: HTMLElement = document.createElement('div');

  function checkWidth(el: HTMLElement, expectedValue: string) {
    expect(el.style.width).toBe(expectedValue);
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        TableResizeService,
      ],
    });
  });

  it('should register and unregister header/row', inject([TableResizeService], (service: TableResizeService) => {
    const setSpy = spyOn(service, 'setWidth');
    service.registerHeader(headerElement);
    expect(service.setWidth).toHaveBeenCalled();
    expect(service.header).toEqual(headerElement);

    service.registerRow(rowElement);
    expect(setSpy.calls.count()).toEqual(2);
    expect(service.rows).toEqual([rowElement]);

    service.unregisterRow(rowElement);
    expect(service.rows).toEqual([]);
  }));

  describe('setFlex', () => {

    headerElement.innerHTML = `
      <div class="a"></div>
      <div class="b"></div>
    `;
    rowElement.innerHTML = `
      <div class="c"></div>
      <div class="d"></div>
    `;

    it('should resize header and row', inject([TableResizeService], (service: TableResizeService) => {
      const headerEle = <HTMLElement>headerElement.querySelector('.a');
      const rowEle = <HTMLElement>rowElement.querySelector('.c');
      service.registerHeader(headerElement);
      service.registerRow(rowElement);

      service.resize(headerEle, 5);
      checkWidth(headerEle, '5px');
      checkWidth(rowEle, '5px');
    }));

    it('should set width', inject([TableResizeService], (service: TableResizeService) => {
      const headerEle = <HTMLElement>headerElement.querySelector('.a');
      const rowEle = <HTMLElement>rowElement.querySelector('.c');
      service.registerHeader(headerElement);
      service.registerRow(rowElement);

      service.setWidth(['10px', '10px']);
      checkWidth(headerEle, '10px');
      checkWidth(rowEle, '10px');
    }));

    it('should reset width', inject([TableResizeService], (service: TableResizeService) => {
      const headerEle = <HTMLElement>headerElement.querySelector('.a');
      const rowEle = <HTMLElement>rowElement.querySelector('.c');
      service.registerHeader(headerElement);
      service.registerRow(rowElement);

      service.setWidth(['10px', '10px']);
      service.resetWidth();
      checkWidth(headerEle, '');
      checkWidth(rowEle, '');
    }));
  });
});
