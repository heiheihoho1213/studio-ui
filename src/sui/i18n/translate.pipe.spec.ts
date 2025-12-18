import { TestBed, inject } from '@angular/core/testing';
import { ChangeDetectorRef } from '@angular/core';

import { SuiTranslateService } from './translate.service';
import { SUI_I18N_SERVICE_PROVIDER } from './translate.service';
import { SUI_I18N_LANGE } from './i18n-token';

import { TranslatePipe } from './translate.pipe';

describe('TranslatePipe', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: SUI_I18N_LANGE, useValue: 'en_US' },
        SUI_I18N_SERVICE_PROVIDER,
        ChangeDetectorRef,
      ],
    });
  });

  it('create an instance', inject([SuiTranslateService, ChangeDetectorRef], (service: SuiTranslateService, ref: ChangeDetectorRef) => {
    const pipe = new TranslatePipe(service, ref);

    expect(pipe.transform(null)).toEqual('');
    expect(pipe.transform('SUI.TABLE.NO_MATCH')).toEqual('SUI.TABLE.NO_MATCH');
    expect(pipe.transform('SUI.TABLE.NO_CONTENT')).toEqual('No content');
    expect(pipe.transform('SUI.TABLE.NO_CONTENT')).toEqual('No content');

    pipe.ngOnDestroy();
    expect(pipe.onLangChange).toEqual(undefined);
  }));

  it('should re-translate on lang change',
    inject([SuiTranslateService, ChangeDetectorRef], (service: SuiTranslateService, ref: ChangeDetectorRef) => {
    const pipe = new TranslatePipe(service, ref);
    const spyCdr = spyOn((pipe as any), 'markForCheck');

    service.setLocale('zh_CN');
    expect(spyCdr).toHaveBeenCalled();
  }));
});
