import { Component, OnInit, HostBinding, Input, ElementRef, OnChanges } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'sui-property',
  templateUrl: './property.component.html',
})
export class PropertyComponent implements OnInit, OnChanges {
  @HostBinding('class.sui-property') hostClass = true;
  @Input() icon: string;
  @Input() label: string;
  @Input() labelWidth: string;
  @Input() value: string;
  @Input() color: string;
  @Input() link: string;

  classMap = {};

  constructor(
    private elementRef: ElementRef,
    private router: Router,
  ) { }

  ngOnInit() {
  }

  ngOnChanges(changes) {
    if (this.color) {
      this.setClassMap(changes.color);
    }
  }

  setClassMap(colorChange) {
    if (colorChange.currentValue && colorChange.previousValue) {
      this.elementRef.nativeElement.classList.remove(`sui-property-${colorChange.previousValue}`);
      this.elementRef.nativeElement.classList.add(`sui-property-${colorChange.currentValue}`);
    } else {
      this.elementRef.nativeElement.classList.add(`sui-property-${colorChange.currentValue}`);
    }
  }

  goToLink() {
    if (this.link) {
      this.router.navigateByUrl(this.link);
    }
  }
}
