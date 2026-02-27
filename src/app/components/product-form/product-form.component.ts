import { Component, Output, EventEmitter } from '@angular/core';
import { Product } from '../../app.product';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss'
})
export class ProductFormComponent {

  name = '';
  price = 0;

  @Output() productCreated = new EventEmitter<Product>();

  addProduct() {
    const newProduct: Product = {
      id: Date.now(),
      name: this.name,
      price: this.price
    };
    
    this.productCreated.emit(newProduct)

    this.name = '';
    this.price = 0;
  }
}