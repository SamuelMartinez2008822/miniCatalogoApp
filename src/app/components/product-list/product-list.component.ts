import { Component, Output, Input, EventEmitter } from '@angular/core';
import { Product } from '../../app.product';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent {
	@Input() products: Product[] = [];
	@Output() _deleteProduct = new EventEmitter<number>();

  	deleteProduct(id: number) {
    	this._deleteProduct.emit(id);
  	}
}