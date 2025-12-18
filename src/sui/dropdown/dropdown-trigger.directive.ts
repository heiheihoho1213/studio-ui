import {
  Directive,
  OnInit,
  Input,
  Output,
  EventEmitter,
  AfterViewInit,
  ElementRef,
  Optional,
  Renderer2,
  HostBinding,
  HostListener,
} from '@angular/core';
import { DropdownComponent } from './dropdown.component';

@Directive({
  selector: '[suiDropdownTrigger]',
})
export class DropdownTriggerDirective implements OnInit {
  @HostBinding('class.sui-dropdown-open') dropdownOpenClass;

  @Input('suiDropdownTrigger') suiDropdownTrigger: DropdownComponent;
  @Output() suiDropdownVisible = new EventEmitter<boolean>();

  @HostListener('click') onHostClick() {
    this.show();
  }

  constructor(
    public elementRef: ElementRef,
    private renderer: Renderer2,
  ) {}

  ngOnInit() {
    this.suiDropdownTrigger.setOverlayOrigin(this);

    this.suiDropdownTrigger.visible
    .subscribe((visible: boolean) => {
      this.dropdownOpenClass = visible;
      this.suiDropdownVisible.emit(visible);
    });
  }

  show() {
    this.suiDropdownTrigger.show();
  }

}
