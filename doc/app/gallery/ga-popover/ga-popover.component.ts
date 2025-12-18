import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'sui-ga-popover',
  templateUrl: './ga-popover.component.html',
  styleUrls: ['./ga-popover.component.sass'],
})
export class GaPopoverComponent implements OnInit {
  topPositions = ['topLeft', 'top', 'topRight'];
  bottomPositions = ['bottomLeft', 'bottom', 'bottomRight'];
  leftPositions = ['leftTop', 'left', 'leftBottom'];
  rightPositions = ['rightTop', 'right', 'rightBottom'];

  constructor() { }

  ngOnInit() {
  }

}
