import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'sui-ga-dropdown',
  templateUrl: './ga-dropdown.component.html',
  styleUrls: ['./ga-dropdown.component.sass'],
})
export class GaDropdownComponent implements OnInit {
  positions = ['bottomLeft', 'bottomCenter', 'bottomRight', 'topLeft', 'topCenter', 'topRight'];
  visible: boolean;

  constructor() { }

  ngOnInit() {
  }

  onDropdownVisibleChange(visible: boolean) {
    this.visible = visible;
  }
}
