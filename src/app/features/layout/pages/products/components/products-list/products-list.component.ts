import { Component } from '@angular/core';
import { ProductCardComponent } from '../product-card/product-card.component';
import { IProduct } from '../model';
import { ProductData } from '../data';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.scss',
})
export class ProductsListComponent {
  products: IProduct[] = ProductData;
}
