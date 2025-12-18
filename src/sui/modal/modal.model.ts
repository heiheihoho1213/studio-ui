import { Injector } from '@angular/core';
import { Subject } from 'rxjs';

export interface ConfirmModalConfig {
  title?: string;
  message?: string;
  type?: 'primary' | 'default' | 'danger' | 'warning' | 'success';
}

export interface SuiModalConfig {
  data?: any;
  title?: string;
  size?: string;
  backdropClose?: boolean;
  injector?: Injector;
}

export type ComponentType<T> = new (...args: any[]) => T;

export interface ResponseError {
  message?: string;
}
