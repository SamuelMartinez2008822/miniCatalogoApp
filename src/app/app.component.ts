import { Component } from '@angular/core';
import { Product } from './app.product';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
    title = 'miniCatalogo';

    products: Product [] = [];

    addProduct (producto: Product) {
        this.products.push(producto);
    }

    deleteProduct (id: number) {
        this.products = this.products.filter(p => p.id !== id);
    }

    get total(): number {
        return this.products.reduce((suma, producto) => suma + producto.price, 0);
    }

    maxPrice: number = 0;

    get productosFiltrados(): Product[] {
        if (this.maxPrice <= 0 || !this.maxPrice) {
            return this.products;
        }
        return this.products.filter(p => p.price <= this.maxPrice);
    }

    up() {
        this.products = [...this.products].sort((a, b) => a.price - b.price);
    }

    down() {
        this.products = [...this.products].sort((a, b) => b.price - a.price);
    }
}