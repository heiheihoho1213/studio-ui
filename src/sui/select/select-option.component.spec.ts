import { Component, NO_ERRORS_SCHEMA} from '@angular/core';
import { async, inject, ComponentFixture, TestBed, fakeAsync, flush } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { OverlayModule, OverlayContainer } from '@angular/cdk/overlay';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { Subject } from 'rxjs';

import { SuiTranslateService } from '../i18n/i18n.module';
import { TranslatePipeStub } from '../../mock';

import { SelectOptionComponent } from './select-option.component';
import { SelectComponent } from './select.component';
import { CheckboxComponent, SelectOptionFilterPipeStub } from '../../mock';

import { SelectStoreService } from './select-store.service';

@Component({
  template: `
  <sui-select>
    <sui-select-option value="1" label="1"></sui-select-option>
    <sui-select-option value="2" label="2"></sui-select-option>
  </sui-select>
  `,
})
class TestComponent {
}

class SuiTranslateServiceStub {
  onLangChange = new Subject();
}

class SelectStoreServiceStub {
  removeOption() {
  }

  addOption() {
  }
}

describe('SelectOptionComponent', () => {
  let fixture: ComponentFixture<TestComponent>;
  let component: SelectComponent;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [ NO_ERRORS_SCHEMA ],
      imports: [
        OverlayModule,
        FormsModule,
        BrowserAnimationsModule,
      ],
      declarations: [
        TranslatePipeStub,
        SelectOptionFilterPipeStub,
        SelectOptionComponent,
        SelectComponent,
        TestComponent,
        CheckboxComponent,
      ],
      providers: [
        {
          provide: SuiTranslateService,
          useClass: SuiTranslateServiceStub,
        },
        {
          provide: SelectStoreService,
          useClass: SelectStoreServiceStub,
        },
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.debugElement.query(By.directive(SelectComponent)).componentInstance;
    component.show();
    fixture.detectChanges();
  });

  it('should be attached to overlay container', () => {
    const options = document.querySelectorAll('sui-select-option-item');
    expect(options.length).toBeGreaterThan(0);
  });
});
