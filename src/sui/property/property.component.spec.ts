import {Component, NO_ERRORS_SCHEMA} from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Router } from '@angular/router';

import { TranslatePipeStub } from '../../mock';

import { PropertyComponent } from './property.component';

class RouterStub {
  navigateByUrl() {}
}

@Component({
  template: `
    <sui-property
      icon="pile"
      value="商务部仓储项目"
      label="项目项目项目"
      link="/"
      [color]="color"
    ></sui-property>
  `,
})
class TestComponent {
  color: string;
}

describe('PropertyComponent', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let property: HTMLElement;
  let router: Router;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [
        TestComponent,
        PropertyComponent,
        TranslatePipeStub,
      ],
      providers: [
        {
          provide: Router,
          useClass: RouterStub,
        },
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    component.color = 'danger';
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });

  it('should change color when color type change', () => {
    property = fixture.debugElement.query(By.css('sui-property')).nativeElement;
    expect(property.classList.contains('sui-property-danger')).toBeTruthy();

    component.color = 'normal';
    fixture.detectChanges();
    expect(property.classList.contains('sui-property-normal')).toBeTruthy();
    expect(property.classList.contains('sui-property-danger')).toBeFalsy();
  });

  it('should gotoLink when value click and have line', () => {
    spyOn(router, 'navigateByUrl');
    property = fixture.debugElement.query(By.css('sui-property')).nativeElement;
    const link: HTMLElement = property.querySelector('.link');

    link.click();
    expect(router.navigateByUrl).toHaveBeenCalledWith('/');
  });
});
