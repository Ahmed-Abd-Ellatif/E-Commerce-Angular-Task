import { Component } from '@angular/core';
import { SharedButtonComponent } from '../shared-button/shared-button.component';

@Component({
  selector: 'app-button-variants',
  standalone: true,
  imports: [SharedButtonComponent],
  templateUrl: './button-variants.component.html',
  styleUrl: './button-variants.component.scss',
})
export class ButtonVariantsComponent {}
