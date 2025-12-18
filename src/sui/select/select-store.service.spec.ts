import { TestBed, inject, async } from '@angular/core/testing';

import { bufferCount } from 'rxjs/operators';

import { SelectStoreService, SelectOption } from './select-store.service';

describe('SelectStoreService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [ SelectStoreService ],
  }));

  it('should be created', () => {
    const service: SelectStoreService = TestBed.inject(SelectStoreService);
    expect(service).toBeTruthy();
  });

  describe('manage options', () => {
    it('should add/remove option', () => {
      const service: SelectStoreService = TestBed.inject(SelectStoreService);
      const option1 = new SelectOption(1, 1);
      const option2 = new SelectOption(2, 2);
      service.addOption(option1);
      service.addOption(option2);
      expect(service.options).toEqual([option1, option2]);

      service.removeOption(option1);
      expect(service.options).toEqual([option2]);
    });
  });

  describe('select', () => {
    let service: SelectStoreService;
    let option1: SelectOption;
    let option2: SelectOption;

    beforeEach(() => {
      service = TestBed.inject(SelectStoreService);
      option1 = new SelectOption(1, 1);
      option2 = new SelectOption(2, 2);
      service.addOption(option1);
      service.addOption(option2);
    });

    describe('in single mode', () => {
      it('toggle select', () => {
        const res1 = new SelectOption(1, 1, true);
        const res2 = new SelectOption(2, 2, true);
        service.toggleSelect(option2);
        expect(service.options).toEqual([option1, res2]);
        service.toggleSelect(option1);
        expect(service.options).toEqual([res1, option2]);
      });

      it('should clear', () => {
        service.toggleSelect(option1);
        service.clear();
        expect(service.options).toEqual([option1, option2]);
      });

      it('should emit value change when select change', async(() => {
        let values;
        service.selectValuesChange.pipe(bufferCount(3)).subscribe((vs) => {
          values = vs;
        });

        service.toggleSelect(option1);
        service.toggleSelect(option2);
        service.clear();

        expect(values).toEqual([1, 2, undefined]);
      }));
    });

    describe('in multiple mode', () => {
      beforeEach(() => {
        service.mode = 'multiple';
      });

      it('select many', () => {
        const res1 = new SelectOption(1, 1, true);
        const res2 = new SelectOption(2, 2, true);
        service.toggleSelect(option2);
        expect(service.options).toEqual([option1, res2]);
        service.toggleSelect(option1);
        expect(service.options).toEqual([res1, res2]);
      });

      it('should emit value change when select change', async(() => {
        let values;
        service.selectValuesChange.pipe(bufferCount(3)).subscribe((vs) => {
          values = vs;
        });

        service.toggleSelect(option1);
        service.toggleSelect(option2);
        service.clear();

        expect(values).toEqual([
          [1],
          [1, 2],
          [],
        ]);
      }));
    });
  });
});
