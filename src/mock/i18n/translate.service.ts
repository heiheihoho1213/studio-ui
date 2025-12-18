import { EventEmitter } from '@angular/core';

export class TranslateServiceStub {
  onLangChange = new EventEmitter();
  langBCP47 = '';
  lang = '';
  setLocale() {}
  translateKey() {}
}
