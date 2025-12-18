import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'sui-ga-steps',
  templateUrl: './ga-steps.component.html',
  styleUrls: ['./ga-steps.component.sass'],
})
export class GaStepsComponent implements OnInit {
  steps = ['第一步', '第二步', '第三步'];

  current = 0;

  constructor() { }

  ngOnInit() { }

  prev() {
    this.current --;
  }

  next() {
    this.current ++;
  }

}
