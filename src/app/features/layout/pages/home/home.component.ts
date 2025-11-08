import { Component } from '@angular/core';
import { HeroSectionComponent } from '../../../../shared/hero-section/hero-section.component';
import { ButtonVariantsComponent } from '../../../../shared/button-variants/button-variants.component';
import { ProductsListComponent } from '../products/components/products-list/products-list.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroSectionComponent,
    ButtonVariantsComponent,
    ProductsListComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {}
