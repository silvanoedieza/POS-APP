import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class ProductComponent {

  productName = '';
  productPrice: number | null = null;
  productQuantity: number | null = null;
  productCategory = '';

  products: any[] = [];

  saveProduct() {
    if (
      this.productName &&
      this.productPrice !== null &&
      this.productQuantity !== null &&
      this.productCategory
    ) {
      this.products.push({
        name: this.productName,
        price: this.productPrice,
        quantity: this.productQuantity,
        category: this.productCategory,
        description: ''
      });

      this.productName = '';
      this.productPrice = null;
      this.productQuantity = null;
      this.productCategory = '';
    }
  }
}
