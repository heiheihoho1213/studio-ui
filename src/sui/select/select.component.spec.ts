import {
  Component,
  DebugElement,
  NO_ERRORS_SCHEMA,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { async, inject, fakeAsync, ComponentFixture, TestBed, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { OverlayModule, OverlayContainer } from '@angular/cdk/overlay';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { Subject } from 'rxjs';

import { SuiTranslateService } from '../i18n/i18n.module';
import { TranslatePipeStub, SelectOptionFilterPipeStub } from '../../mock';

import { SelectComponent } from './select.component';
import { SelectOptionComponent } from './select-option.component';
import { SelectStoreService, SelectOption } from './select-store.service';

@Component({
  template: '<sui-select [placeholder]="placeholder"></sui-select>',
})
class SelectWithPlaceholderComponent {
  placeholder: string;
}

@Component({
  template: `
    <sui-select [(ngModel)]="model" placement="topRight" mode="single">
      <sui-select-option *ngFor="let option of options" [value]="option" [label]="option">{{option}}</sui-select-option>
    </sui-select>
  `,
})
class SelectWithOptionsComponent {
  options = [];
  model: any;
  mode: string;
}

class SuiTranslateServiceStub {
  onLangChange = new Subject();
}

class SelectStoreServiceStub {
  clear() {
  }
  selectByValues() {
  }
  destroy() {
  }
}

describe('SelectComponent', () => {
  let fixture: ComponentFixture<any>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [
        FormsModule,
        OverlayModule,
        BrowserAnimationsModule,
      ],
      declarations: [
        TranslatePipeStub,
        SelectComponent,
        SelectOptionComponent,
        SelectWithOptionsComponent,
        SelectOptionFilterPipeStub,
        SelectWithPlaceholderComponent,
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

  describe('basic behaviors', () => {
    let component: SelectComponent;
    let element: HTMLElement;

    beforeEach(() => {
      fixture = TestBed.createComponent(SelectComponent);
      component = fixture.componentInstance;
      element = fixture.debugElement.nativeElement;
      fixture.detectChanges();
    });

    it('should add sui-select class to host element', () => {
      expect(element.classList).toContain('sui-select');
    });

    it('should add tabindex = 0 to attributes of host element', () => {
      expect(element.getAttribute('tabindex')).toBe('0');
    });
  });

  describe('head label&placeholder', () => {
    let testComponent: SelectWithPlaceholderComponent;
    let component: SelectComponent;
    let element: HTMLElement;

    beforeEach(() => {
      fixture = TestBed.createComponent(SelectWithPlaceholderComponent);
      testComponent = fixture.componentInstance;
      component = fixture.debugElement.query(By.directive(SelectComponent)).componentInstance;
      element = fixture.debugElement.nativeElement;
      fixture.detectChanges();
    });

    it('should show placeholder when label is empty', () => {
      component.placeholder = 'placeholder';
      fixture.detectChanges();
      const placeholder = element.querySelector('.sui-select-placeholder');
      const label = element.querySelector('.sui-select-label');
      expect(placeholder).toBeTruthy();
      expect(placeholder.textContent.trim()).toBe('placeholder');
      expect(label).toBeNull();
    });

    it('should remove placeholder when label is defined', fakeAsync(() => {
      const option = new SelectOption('world', 'hello');
      component.store.addOption(option);
      component.store.toggleSelect(option);
      tick(150);
      fixture.detectChanges();
      const placeholder = element.querySelector('.sui-select-placeholder');
      const label = element.querySelector('.sui-select-label');
      expect(placeholder).toBeNull();
      expect(label).toBeTruthy();
      expect(label.textContent.trim()).toBe('hello');
    }));
  });

  describe('with options', () => {
    let testComponent: SelectWithOptionsComponent;
    let component: SelectComponent;
    let element: HTMLElement;

    beforeEach(() => {
      fixture = TestBed.createComponent(SelectWithOptionsComponent);
      testComponent = fixture.componentInstance;
      component = fixture.debugElement.query(By.directive(SelectComponent)).componentInstance;
      component.show();
      element = fixture.debugElement.nativeElement;
      fixture.detectChanges();
    });

    it('should display no options message when options are empty', () => {
      fixture.detectChanges();
      const noOptionsElement = document.querySelector('.sui-select-no-option');
      expect(noOptionsElement).not.toBeNull();
    });

    it('should not display no options message when there are options', () => {
      testComponent.options = ['hello'];
      fixture.detectChanges();
      const noOptionsElement = document.querySelector('.sui-select-no-options');
      expect(noOptionsElement).toBeNull();
    });

    it('should set options', () => {
      testComponent.options = [1, 2];
      fixture.detectChanges();
      expect(component.store.options.length).toEqual(2);
    });

    it('should set width on open', () => {
      component.show();
      expect(component.triggerWidth).toBeTruthy();
    });

    describe('with clear operation', () => {
      beforeEach(() => {
        testComponent.options = [1, 2, 3];
        fixture.detectChanges();
      });

      it('should clear', fakeAsync(() => {
        testComponent.model = 1;
        fixture.detectChanges();
        tick();
        component.clear(new MouseEvent('click'));
        tick(150);
        expect(component.store.selectedOptions.length).toBe(0);
        expect(testComponent.model).toBeFalsy();
      }));

    });
  });
});
