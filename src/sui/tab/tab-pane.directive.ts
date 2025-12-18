import {
  OnInit,
  Directive,
  ViewContainerRef,
  TemplateRef,
} from '@angular/core';

@Directive({
  selector: '[suiTabPane]',
})
export class TabPaneDirective implements OnInit {

  constructor(
    private viewContainerRef: ViewContainerRef,
    private template: TemplateRef<TabPaneDirective>,
  ) { }

  ngOnInit() {
    this.hide();
  }

  show() {
    this.viewContainerRef.createEmbeddedView(this.template);
  }

  hide() {
    this.viewContainerRef.clear();
  }

}
