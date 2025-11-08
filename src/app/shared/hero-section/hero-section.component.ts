import { Component } from '@angular/core';
import { SharedButtonComponent } from '../shared-button/shared-button.component';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [SharedButtonComponent],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss',
})
export class HeroSectionComponent {}
