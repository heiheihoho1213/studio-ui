import { Component, OnInit } from '@angular/core';

import get from 'lodash-es/get';

@Component({
  selector: 'sui-ga-table',
  templateUrl: './ga-table.component.html',
  styleUrls: ['./ga-table.component.sass'],
})
export class GaTableComponent implements OnInit {
  tableData = [
    {id: 1, name: 'cat', type: 'limb', desc: 'miao'},
    {id: 2, name: 'dog', type: 'limb', desc: 'wuf'},
    {id: 3, name: 'fish', type: 'no-limb', desc: 'blue'},
    {id: 4, name: 'cow', type: 'limb', desc: 'mow'},
    {id: 1, name: 'cat', type: 'limb', desc: 'miao'},
    {id: 2, name: 'dog', type: 'limb', desc: 'wuf'},
    {id: 3, name: 'fish', type: 'no-limb', desc: 'blue'},
    {id: 4, name: 'cow', type: 'limb', desc: 'mow'},
    {id: 1, name: 'cat', type: 'limb', desc: 'miao'},
    {id: 2, name: 'dog', type: 'limb', desc: 'wuf'},
    {id: 3, name: 'fish', type: 'no-limb', desc: 'blue'},
    {id: 4, name: 'cow', type: 'limb', desc: 'mow'},
    {id: 1, name: 'cat', type: 'limb', desc: 'miao'},
    {id: 2, name: 'dog', type: 'limb', desc: 'wuf'},
    {id: 3, name: 'fish', type: 'no-limb', desc: 'blue'},
    {id: 4, name: 'cow', type: 'limb', desc: 'mow'},
    {id: 1, name: 'cat', type: 'limb', desc: 'miao'},
    {id: 2, name: 'dog', type: 'limb', desc: 'wuf'},
    {id: 3, name: 'fish', type: 'no-limb', desc: 'blue'},
    {id: 4, name: 'cow', type: 'limb', desc: 'mow'},
    {id: 1, name: 'cat', type: 'limb', desc: 'miao'},
    {id: 2, name: 'dog', type: 'limb', desc: 'wuf'},
    {id: 3, name: 'fish', type: 'no-limb', desc: 'blue'},
    {id: 4, name: 'cow', type: 'limb', desc: 'mow'},
    {id: 1, name: 'cat', type: 'limb', desc: 'miao'},
    {id: 2, name: 'dog', type: 'limb', desc: 'wuf'},
    {id: 3, name: 'fish', type: 'no-limb', desc: 'blue'},
    {id: 4, name: 'cow', type: 'limb', desc: 'mow'},
    {id: 1, name: 'cat', type: 'limb', desc: 'miao'},
    {id: 2, name: 'dog', type: 'limb', desc: 'wuf'},
    {id: 3, name: 'fish', type: 'no-limb', desc: 'blue'},
    {id: 4, name: 'cow', type: 'limb', desc: 'mow'},
  ];
  filteredData = [];
  searchFilter: string;

  loading = true;

  loadingTableData: any[];

  constructor() { }

  ngOnInit() {
    this.getFilteredData();
  }

  getFilteredData() {
    this.filteredData = this.tableData.slice();

    if (this.searchFilter) {
      this.filteredData = this.filteredData.filter((data) => {
        return data.name.toLowerCase().indexOf(this.searchFilter.toLowerCase()) > -1 ||
          data.type.toLowerCase().indexOf(this.searchFilter.toLowerCase()) > -1;
      });
    }

    return this.filteredData;
  }

  toggleSublist(datum) {
    datum.showSublist = !datum.showSublist;
  }

  startLoading() {
    this.loading = true;
  }

  stopLoading() {
    this.loading = false;
    this.loadingTableData = [
      {name: 'red', alias: '红色'},
      {name: 'blue', alias: '蓝色'},
    ];
  }

  onSortChange(sortOrder: {key: string; order: 'asc' | 'desc'}) {
    // do some operation
    this.doSort(sortOrder);
  }

  doSort(sortOrder: {key: string; order: 'asc' | 'desc'}) {
    if (sortOrder.order) {
      this.filteredData = this.tableData.slice().sort((a, b) => {
        const x = sortOrder.order === 'asc' ? get(a, sortOrder.key) : get(b, sortOrder.key);
        const y = sortOrder.order === 'asc' ? get(b, sortOrder.key) : get(a, sortOrder.key);
        if (x > y) {
          return 1;
        } else if (x < y) {
          return -1;
        }
        return 0;
      });
    } else {
      this.filteredData = this.tableData.slice();
    }
  }
}
