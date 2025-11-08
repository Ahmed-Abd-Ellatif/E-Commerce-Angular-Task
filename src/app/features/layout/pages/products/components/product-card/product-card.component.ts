import { Component, Input } from '@angular/core';
import { SharedButtonComponent } from '../../../../../../shared/shared-button/shared-button.component';
import { IProduct } from '../model';
import { SharedService } from '../../../../../../shared/services/shared.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [SharedButtonComponent],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
})
export class ProductCardComponent {
  @Input() product!: IProduct;
  constructor(private _sharedService: SharedService) {}

  addToCart(product: IProduct) {
    this._sharedService.cartItems.update((prev) => [...prev, product]);
  }
}
