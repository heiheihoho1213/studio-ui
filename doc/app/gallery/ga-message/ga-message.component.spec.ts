import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GaMessageComponent } from './ga-message.component';

describe('GaMessageComponent', () => {
  let component: GaMessageComponent;
  let fixture: ComponentFixture<GaMessageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GaMessageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GaMessageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
