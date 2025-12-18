import { NgModule, Component } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TranslatePipeStub } from '../../../mock';
import { ModalContainerComponent } from './modal-container.component';
import { ModalCountService } from '../modal.module';

@Component({
  template: `
    <div></div>
  `,
})
class TestComponent {}

@NgModule({
  declarations: [TestComponent],
  entryComponents: [
    TestComponent,
  ],
})
class TestModule {}

describe('ModalContainerComponent', () => {
  let component: ModalContainerComponent;
  let fixture: ComponentFixture<ModalContainerComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [TestModule],
      declarations: [
        ModalContainerComponent,
        TranslatePipeStub,
      ],
      providers: [
        ModalCountService,
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalContainerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should init modal', () => {
    component.modalBodyComponent = TestComponent;
    component.config = {title: 'Test Modal', size: 'sm'};
    component.ngAfterViewInit();

    expect(component.title).toEqual('Test Modal');
    expect(component.size).toEqual('sm');
    component.clean();
  });

  it('should close', () => {
    spyOn(component.modalRef.afterClose, 'complete');

    component.close();
    expect(component.modalRef.afterClose.complete).toHaveBeenCalled();
  });

  it('should clean', () => {
    spyOn(document, 'removeEventListener');
    component.clean();
    expect(document.removeEventListener).toHaveBeenCalled();

    component.clean();
    expect(document.body.classList.contains('sui-modal-open')).toBeFalsy();
  });
});
