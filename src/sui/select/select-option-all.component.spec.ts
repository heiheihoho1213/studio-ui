import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { OverlayModule } from '@angular/cdk/overlay';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

import { IconModule } from '../icon/icon.module';
import { TranslatePipeStub, CheckboxComponent, SelectOptionFilterPipeStub } from '../../mock';
import { SelectOptionAllComponent } from './select-option-all.component';
import { SelectComponent } from './select.component';

@Component({
  template: `
  <sui-select mode="single">
    <sui-select-option-all></sui-select-option-all>
  </sui-select>
  `,
})
class IllegalComponent {
}

@Component({
  template: `
  <sui-select mode="multiple">
    <sui-select-option-all></sui-select-option-all>
  </sui-select>
  `,
})
class LegalComponent {
}

describe('SelectOptionAllComponent', () => {
  let legalComponent: LegalComponent;
  let illegalComponent: IllegalComponent;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [ NO_ERRORS_SCHEMA ],
      imports: [
        FormsModule,
        OverlayModule,
        NoopAnimationsModule,
      ],
      declarations: [
        TranslatePipeStub,
        CheckboxComponent,
        SelectOptionFilterPipeStub,
        SelectOptionAllComponent,
        SelectComponent,
        IllegalComponent,
        LegalComponent,
      ],
    })
    .compileComponents();
  }));

  it('should throw when place select-all option in single select', () => {
    const illegalFixture = TestBed.createComponent(IllegalComponent);
    illegalComponent = illegalFixture.componentInstance;
    expect(() => illegalFixture.detectChanges()).toThrow();
  });

  it('should create in multiple select', () => {
    const legalFixture = TestBed.createComponent(LegalComponent);
    legalComponent = legalFixture.componentInstance;
    legalFixture.detectChanges();
    expect(legalComponent).toBeTruthy();
  });

});
