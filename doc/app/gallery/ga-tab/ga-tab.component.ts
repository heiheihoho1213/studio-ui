import { Component, OnInit, HostBinding } from '@angular/core';

@Component({
  template: `
    <div>Cutom Tab</div>
    <div>Current time: {{date}}</div>
  `,
})
export class GaCustomTabComponent {
  date = new Date();
}

@Component({
  selector: 'sui-ga-tab',
  templateUrl: './ga-tab.component.html',
  styleUrls: ['./ga-tab.component.sass'],
})
export class GaTabComponent implements OnInit {
  @HostBinding('class.sui-ga-tab') hostClass = true;

  lineIndex = 0;
  normalIndex = 0;
  customizeIndex = 0;

  customTabComponent = GaCustomTabComponent;

  constructor() { }

  ngOnInit() {
  }

}
