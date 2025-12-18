import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'sui-ga-property',
  templateUrl: './ga-property.component.html',
  styleUrls: ['./ga-property.component.sass'],
})
export class GaPropertyComponent implements OnInit {

  properties = [
    {
      icon: 'pile',
      value: '商务部仓储项目',
      label: '项目项目项目',
    },
    {
      icon: 'user',
      value: 'Monica',
      label: '创建者',
    },
    {
      icon: null,
      value: '待付费',
      label: '付费状态',
      color: 'danger',
    },
    {
      icon: 'share',
      value: '跳转到首页',
      label: '链接链接',
      link: '/',
    },
  ];

  constructor() { }

  ngOnInit() {
  }

}
