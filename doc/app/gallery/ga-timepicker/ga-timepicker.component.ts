import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'sui-ga-timepicker',
  templateUrl: './ga-timepicker.component.html',
  styleUrls: ['./ga-timepicker.component.sass'],
})
export class GaTimepickerComponent implements OnInit {
  time: any;
  timeInput: any;

  constructor() { }

  ngOnInit() {
  }

}
