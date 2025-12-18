import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'sui-ga-menu',
  templateUrl: './ga-menu.component.html',
  styleUrls: ['./ga-menu.component.sass'],
})
export class GaMenuComponent implements OnInit {
  chosen = '';

  placement = 'bottom';

  constructor() { }

  ngOnInit() {
  }

  choose(choice: string) {
    this.chosen = choice;
  }

}
