import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'sui-ga-datepicker',
  templateUrl: './ga-datepicker.component.html',
  styleUrls: ['./ga-datepicker.component.sass'],
})
export class GaDatepickerComponent implements OnInit {
  date = null;
  dateTime = null;
  presetDateTime = '2018-08-09T02:39:59.530Z';
  customDateTime = null;

  constructor() { }

  ngOnInit() {
  }

}
