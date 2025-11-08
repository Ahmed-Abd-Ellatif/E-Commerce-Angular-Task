import { Injectable, signal, WritableSignal } from '@angular/core';
import { IProduct } from '../../features/layout/pages/products/components/model';

@Injectable({
  providedIn: 'root',
})
export class SharedService {
  cartItems = signal<IProduct[]>([]);
  constructor() {}
}
