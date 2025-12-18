import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { MessageContainerComponent } from './message-container/message-container.component';
import { MessageComponent } from './message.component';

@Component({
  selector: 'sui-test-component',
  template: '<sui-message [message]="message" [index]="index"></sui-message>',
})
class MessageContainerStubComponent {
  message = {
    options: {
      animate: true,
      duration: 10,
      pauseOnHover: true,
    },
  };
  index = 0;

  removeMessage() {}
}

describe('MessageComponent', () => {
  let component: MessageComponent;
  let fixture: ComponentFixture<MessageContainerStubComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [
        MessageComponent,
        MessageContainerStubComponent,
      ],
      imports: [
        BrowserAnimationsModule,
      ],
      providers: [
        {
          provide: MessageContainerComponent,
          useClass: MessageContainerStubComponent,
        },
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MessageContainerStubComponent);
    component = fixture.debugElement.children[0].componentInstance;
    fixture.detectChanges();
  });

  it('on enter/leave', fakeAsync(() => {
    component.onEnter();
    component.onLeave();
    tick(10000);
    expect(component.message.state).toEqual('leave');
  }));
});
