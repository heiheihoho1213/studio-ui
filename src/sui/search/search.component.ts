/**
 * Search, provide basic typing throttle and search event
 *
 * Two ways to use:
 * 1: Bind to ngModelChange, will respond to user typing, enter key and button click
 * 2: Bind to searchEvent, will only respond to enter key and button click
 * (Do not bind to both outputs at the same time. It does not make any sense.)
 */
import { Component, OnInit, HostBinding, OnDestroy, Input, Output, EventEmitter } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { Subject, NEVER } from 'rxjs';
import { takeUntil, distinctUntilChanged, debounceTime, switchMap } from 'rxjs/operators';

@Component({
  selector: 'sui-search',
  templateUrl: './search.component.html',
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: SearchComponent,
    multi: true,
  }],
})
export class SearchComponent implements OnInit, OnDestroy, ControlValueAccessor {
  @HostBinding('class.sui-search') hostClass = true;
  @Input() placeholder: string;
  @Output() searchEvent = new EventEmitter<string>();
  model: string;
  private modelSubject = new Subject<any>();
  private modalChangeSubject = new Subject<any>();
  private ngUnsubscribe = new Subject<any>();
  private controlValueAccessorChangeFn: (value: any) => void = () => { };

  constructor() { }

  ngOnInit() {
    const modelObservable = this.modelSubject
      .asObservable().pipe(
      debounceTime(500),
      distinctUntilChanged(),
      takeUntil(this.ngUnsubscribe),
    );

    // pass true to watch, or false to pause
    this.modalChangeSubject.pipe(
      switchMap(watching => watching ? modelObservable : NEVER),
    ).subscribe(() => {
      this.controlValueAccessorChangeFn(this.model);
    });

    this.modalChangeSubject.next(true);
  }

  ngOnDestroy() {
    this.ngUnsubscribe.next();
    this.ngUnsubscribe.complete();
  }

  search() {
    this.modalChangeSubject.next(false);
    this.controlValueAccessorChangeFn(this.model);
    this.modalChangeSubject.next(true);
    this.searchEvent.emit(this.model);
  }

  onKeyup(event: KeyboardEvent) {
    if (event.code !== 'Enter') { // except for 'enter'
      this.modelSubject.next(this.model);
    }
  }

  writeValue(value: any) {
    this.model = value;
  }

  registerOnChange(fn: (value: any) => void) {
    this.controlValueAccessorChangeFn = fn;
  }

  registerOnTouched(fn: () => void) { }
}
