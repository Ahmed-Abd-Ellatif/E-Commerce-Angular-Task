import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '../../../../node_modules/@angular/common/index';

@Component({
  selector: 'app-shared-button',
  standalone: true,
  imports: [],
  templateUrl: './shared-button.component.html',
  styleUrl: './shared-button.component.scss',
})
export class SharedButtonComponent {
  @Input() label: string = '';
  @Input() className: 'primary' | 'secondary' | 'danger' | 'success' | 'light' =
    'primary';
  @Input() isIcon: boolean = false;
  @Input() iconName: string = '';
  @Input() isFullWidth: boolean = false;
  @Input() isDisabled: boolean = false;
  @Output() clickEvent = new EventEmitter<void>();

  onClickEvent() {
    this.clickEvent.emit();
  }
}
