import { BtnDirective } from './btn.directive';
import { Input, Component, SimpleChanges, SimpleChange } from '@angular/core';
import { async, ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

@Component({
  template: '<button [suiBtn]="color">btn</button>',
})
class ButtonComponent {
  color: string;
}

@Component({
  template: '<button [suiBtn]="color" size="sm">btn</button>',
})
class SmButtonComponent {
  color: string;
}

describe('BtnDirective', () => {
  let component: ButtonComponent;
  let fixture: ComponentFixture<ButtonComponent>;
  let button: HTMLElement;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ButtonComponent, BtnDirective, SmButtonComponent ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ButtonComponent);
    component = fixture.componentInstance;
    button = fixture.debugElement.query(By.css('button')).nativeElement;
    fixture.detectChanges();
  });

  it('should render button', () => {
    expect(button).toBeDefined();
  });

  it('should have .sui-btn class', () => {
    expect(button.classList.contains('sui-btn')).toBeTruthy();
  });

  it('should set color class', () => {
    component.color = 'danger';
    fixture.detectChanges();
    expect(button.classList.contains('sui-btn-danger')).toBeTruthy();
  });

  it('should set btn md size on creation', () => {
    expect(button.classList.contains('sui-btn-md')).toBeTruthy();
  });

  it('should override size class when size input is valid', () => {
    fixture = TestBed.createComponent(SmButtonComponent);
    component = fixture.componentInstance;
    button = fixture.debugElement.query(By.css('button')).nativeElement;
    fixture.detectChanges();
    expect(button.classList.contains('sui-btn-sm')).toBeTruthy();
    expect(button.classList.contains('sui-btn-md')).toBeFalsy();
  });

  it('should click and ripple', fakeAsync(() => {
    button.dispatchEvent(new Event('click'));
    fixture.detectChanges();
    let btnRipple = button.querySelector('.sui-btn-ripple');
    expect(btnRipple).toBeTruthy();

    tick(400);
    btnRipple = button.querySelector('.sui-btn-ripple');
    expect(btnRipple).toBeFalsy();
  }));
});
