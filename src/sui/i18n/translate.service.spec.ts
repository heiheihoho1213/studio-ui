import { TestBed, inject } from '@angular/core/testing';

import { SuiTranslateService } from './translate.service';
import { SUI_I18N_SERVICE_PROVIDER } from './translate.service';
import { SUI_I18N_LANGE } from './i18n-token';

describe('TranslateService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: SUI_I18N_LANGE, useValue: 'en_US' },
        SUI_I18N_SERVICE_PROVIDER,
      ],
    });
  });

  it('should set locale', inject([SuiTranslateService], (service: SuiTranslateService) => {
    expect(service.lang).toEqual('en_US');

    service.setLocale('zh_CN');
    expect(service.lang).toEqual('zh_CN');
  }));

  it('should translate', inject([SuiTranslateService], (service: SuiTranslateService) => {
    expect(service.translateKey(null)).toEqual('');
    expect(service.translateKey('SUI.TABLE.NO_MATCH')).toEqual('SUI.TABLE.NO_MATCH');
    expect(service.translateKey('SUI.TABLE.NO_CONTENT')).toEqual('No content');
  }));
});
