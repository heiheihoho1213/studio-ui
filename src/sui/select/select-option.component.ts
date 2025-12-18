import {
  Component,
  HostBinding,
  Input,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';

import { SuiTranslateService } from '../i18n/i18n.module';
import { SelectStoreService, SelectOption } from './select-store.service';

@Component({
  selector: 'sui-select-option',
  templateUrl: './select-option.component.html',
})
export class SelectOptionComponent implements OnInit {
  @HostBinding('class.sui-select-option') true;
  @HostBinding('class.sui-select-option-disabled') get optionState() {
    return this.disabled;
  }

  @ViewChild(TemplateRef) template: TemplateRef<void>;

  /** 数据值 */
  @Input() value: any;

  /** 展示标签 */
  @Input() label: any;

  /** 选中状态(multiple模式) */
  @Input() selected: boolean;

  /** 禁用 */
  @Input() disabled: boolean;

  option: SelectOption;

  get showCheckbox() {
    return this.store.mode === 'multiple';
  }

  constructor(
    private store: SelectStoreService,
    private translate: SuiTranslateService,
  ) {
  }

  ngOnInit() {
    this.translate.onLangChange
    .subscribe(() => {
      setTimeout(() => {
        this.store.removeOption(this.option);
        this.store.addOption(this.option);
      });
    });

    this.addSelectOption();
  }

  addSelectOption() {
    const label = !this.label ? this.value : this.label;
    this.option = new SelectOption(this.value, label, this.selected);
    this.store.addOption(this.option);
  }
}
