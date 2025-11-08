import { Component } from '@angular/core';
import { SharedButtonComponent } from '../shared-button/shared-button.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [SharedButtonComponent],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss',
})
export class NotFoundComponent {
  constructor(private _router: Router) {}

  backToHome() {
    this._router.navigate(['/']);
  }
}
