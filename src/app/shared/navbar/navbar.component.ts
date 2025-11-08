import { Component, computed, inject } from '@angular/core';
import { SharedButtonComponent } from '../shared-button/shared-button.component';
import { RouterModule } from '@angular/router';
import { SharedService } from '../services/shared.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [SharedButtonComponent, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  constructor(private _sharedService: SharedService) {}
  cartCount = computed(() => this._sharedService.cartItems().length);
}
