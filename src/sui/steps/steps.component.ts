import {
  AfterContentInit,
  OnDestroy,
  Component,
  ContentChildren,
  HostBinding,
  Input,
  QueryList,
} from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { StepItemComponent } from './step-item/step-item.component';

@Component({
  selector: 'sui-steps',
  templateUrl: './steps.component.html',
})
export class StepsComponent implements AfterContentInit, OnDestroy {
  @HostBinding('class.sui-steps') true;
  @ContentChildren(StepItemComponent) steps: QueryList<StepItemComponent>;

  private _current: number;
  @Input()
  set current(value: number) {
    this._current = value;
    this.updateChildrenSteps();
  }
  get current(): number {
    return this._current;
  }

  private destroySubject = new Subject<void>();

  constructor() {}

  ngOnDestroy() {
    this.destroySubject.next();
    this.destroySubject.complete();
  }

  ngAfterContentInit() {
    this.updateChildrenSteps();
    if (this.steps) {
      this.steps.changes.pipe(
        takeUntil(this.destroySubject),
      ).subscribe(this.updateChildrenSteps);
    }
  }

  updateChildrenSteps() {
    if (this.steps) {
      this.steps.toArray().forEach((step, index, attr) => {
        Promise.resolve().then(() => {
          step.index = index;
          step.currentIndex = this.current;
          step.last = attr.length === index + 1;
        });
      });
    }
  }
}
