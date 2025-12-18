import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'sui-ga-select',
  templateUrl: './ga-select.component.html',
  styleUrls: ['./ga-select.component.sass'],
})
export class GaSelectComponent implements OnInit {

  objectOptions = [
    {
      label: 'GA.FORM.OPTION_A',
      value: 'a',
    },
    {
      label: 'GA.FORM.OPTION_B',
      value: 'b',
    },
    {
      label: 'GA.FORM.OPTION_C',
      value: 'c',
      disabled: true,
    },
    {
      label: 'GB.FORM.OPTION_D',
      value: 'd',
    },
  ];

  objectOption = this.objectOptions[0]['value'];

  objectOptionMultiple = [];

  stringOptions = ['hello', 'world'];

  stringOption = 'hello';

  stringOptionMultiple: string;

  disabledOptions = ['Disabled'];

  disabledOption = 'Disabled';

  searchOptions = ['cat', 'dog', 'fish'];

  searchOption: string;

  searchOptionMultiple: string;

  searchObjectOptions = [
    {
      value: 'Meow',
      label: 'cat',
    },
    {
      value: 'Woof',
      label: 'dog',
    },
    {
      value: 'Moo',
      label: 'cow',
    },
  ];

  searchObjectOption: string;

  searchObjectOptionMultiple: string;

  constructor() { }

  ngOnInit() {
  }

}
