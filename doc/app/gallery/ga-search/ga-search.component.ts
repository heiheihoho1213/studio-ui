import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'sui-ga-search',
  templateUrl: './ga-search.component.html',
  styleUrls: ['./ga-search.component.sass'],
})
export class GaSearchComponent implements OnInit {
  search: string;
  modelCount = 0;
  searchCount = 0;

  constructor() { }

  ngOnInit() {
  }

  onModelChange() {
    this.modelCount += 1;
    console.log('model', this.search);
  }

  onSearchEvent() {
    this.searchCount += 1;
    console.log('search', this.search);
  }

}
