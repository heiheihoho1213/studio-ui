import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { TranslatePipeStub } from '../../mock';

import { SearchComponent } from './search.component';

@Component({
  template: '<sui-search [(ngModel)]="model"></sui-search>',
})
class TestWrapperComponent {
  model = '';
}

describe('SearchComponent', () => {
  let component: SearchComponent;
  let testComponent: TestWrapperComponent;
  let fixture: ComponentFixture<TestWrapperComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [FormsModule],
      declarations: [
        SearchComponent,
        TranslatePipeStub,
        TestWrapperComponent,
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestWrapperComponent);
    component = fixture.debugElement.children[0].componentInstance;
    testComponent = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should debounce input', fakeAsync(() => {
    const input: Element = fixture.debugElement.query(By.css('input')).nativeElement;
    component.model = 'test';
    input.dispatchEvent(new Event('keyup'));
    fixture.detectChanges();
    expect(testComponent.model).toEqual('');

    tick(500);
    fixture.detectChanges();
    expect(testComponent.model).toEqual('test');
  }));

  it('should do search', () => {
    spyOn(component.searchEvent, 'emit');
    component.model = 'test';
    component.search();
    expect(component.searchEvent.emit).toHaveBeenCalledWith('test');
  });
});
