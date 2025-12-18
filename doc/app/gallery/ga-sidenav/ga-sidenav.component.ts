import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'sui-ga-sidenav',
  templateUrl: './ga-sidenav.component.html',
  styleUrls: ['./ga-sidenav.component.sass'],
})
export class GaSidenavComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  selectChange(key) {
    console.log('selected key', key);
  }

}
