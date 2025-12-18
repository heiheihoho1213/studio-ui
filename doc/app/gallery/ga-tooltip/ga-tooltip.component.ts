import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'sui-ga-tooltip',
  templateUrl: './ga-tooltip.component.html',
  styleUrls: ['./ga-tooltip.component.sass'],
})
export class GaTooltipComponent implements OnInit {
  topPositions = ['topLeft', 'top', 'topRight'];
  bottomPositions = ['bottomLeft', 'bottom', 'bottomRight'];
  leftPositions = ['leftTop', 'left', 'leftBottom'];
  rightPositions = ['rightTop', 'right', 'rightBottom'];

  constructor() { }

  ngOnInit() {
  }

}
