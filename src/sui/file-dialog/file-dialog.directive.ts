import {
  Directive,
  Input,
  Output,
  EventEmitter,
  HostListener,
} from '@angular/core';

@Directive({
  selector: '[suiFileDialog]',
})
export class FileDialogDirective {
  @Input() suiFileDialog: File;
  @Output() suiFileDialogChange = new EventEmitter<File>();

  @HostListener('click') onHostClick() {
    const input: HTMLInputElement = document.createElement('input');
    input.type = 'file';
    input.click();
    input.addEventListener('change', (event: any) => {
      const {files} = event.target;
      const file = files[0] || null;
      this.suiFileDialogChange.emit(file);
    });
  }

  constructor() { }

}
