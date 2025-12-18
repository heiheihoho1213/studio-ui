import {
  Directive,
  Input,
} from '@angular/core';

@Directive({
  selector: '[suiTabPane]',
})
export class TabPaneDirective {
  @Input() suiTabPane: string;
}
