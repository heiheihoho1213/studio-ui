import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';

import { SuiTranslateService } from '../i18n/i18n.module';
import { CalendarComponent } from './calendar.component';

describe('CalendarComponent', () => {
  let component: CalendarComponent;
  let fixture: ComponentFixture<CalendarComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CalendarComponent ],
      providers: [
        {
          provide: SuiTranslateService,
          useValue: {
            lang: 'zh_CN',
            translateKey: (key) => key,
            onLangChange: new Subject(),
          },
        },
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CalendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should build calendar on set', () => {
    const buildSpy = spyOn(component, 'buildCalendar');

    component.showMonth = 2;
    expect(buildSpy).toHaveBeenCalled();

    component.showYear = 2018;
    expect(buildSpy.calls.count()).toEqual(2);

    const date = new Date('2018-4-10');
    component.value = date;
    expect(component.showMonth).toEqual(3);
    expect(component.showYear).toEqual(2018);
    expect(buildSpy.calls.count()).toEqual(4);

    component.value = date;
    expect(buildSpy.calls.count()).toEqual(4);
  });

  it('should click day', () => {
    spyOn(component.clickDayChange, 'emit');

    const event = new Event('click');
    component.clickDay(event, {disabled: true});
    expect(component.clickDayChange.emit).not.toHaveBeenCalled();
    component.clickDay(event, {disabled: false});
    expect(component.clickDayChange.emit).toHaveBeenCalled();
  });

  it('should click month', () => {
    spyOn(component.clickMonthChange, 'emit');

    const event = new Event('click');
    component.clickMonth(event, {disabled: true});
    expect(component.clickMonthChange.emit).not.toHaveBeenCalled();
    component.clickMonth(event, {disabled: false});
    expect(component.clickMonthChange.emit).toHaveBeenCalled();
  });
});
