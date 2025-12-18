import { Component, OnInit, HostBinding } from '@angular/core';

@Component({
  selector: 'sui-ga-loading',
  templateUrl: './ga-loading.component.html',
  styleUrls: ['./ga-loading.component.sass'],
})
export class GaLoadingComponent implements OnInit {
  @HostBinding('class.sui-ga-loading') hostClass = true;

  loading = false;

  constructor() { }

  ngOnInit() {
    this.enterLoading();
  }

  tabChange(index) {
    this.enterLoading();
  }

  enterLoading() {
    this.loading = true;
    setTimeout(() => {
      this.loading = false;
    }, 5000);
  }
}
