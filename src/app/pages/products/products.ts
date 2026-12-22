import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-products',
  imports: [FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {

  private productService = inject(ProductService);

  products = signal<Product[]>([]);
  errorMessage = signal('');
  successMessage = signal('');

  product: Product = { name: '', price: 0 };
  editingId: number | null = null;

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: data => this.products.set(data),
      error: () => this.errorMessage.set('Impossible de charger les produits.')
    });
  }

  saveProduct(): void {
    this.errorMessage.set('');
    this.successMessage.set('');

    if (!this.product.name.trim() || this.product.price <= 0) {
      this.errorMessage.set('Veuillez saisir un nom et un prix valide.');
      return;
    }

    const request = this.editingId !== null
      ? this.productService.updateProduct(this.editingId, this.product)
      : this.productService.addProduct(this.product);

    request.subscribe({
      next: () => {
        this.successMessage.set(
          this.editingId !== null
            ? 'Produit modifie avec succes.'
            : 'Produit ajoute avec succes.'
        );
        this.resetForm();
        this.loadProducts();
      },
      error: () => this.errorMessage.set('Erreur lors de l enregistrement.')
    });
  }

  editProduct(product: Product): void {
    this.product = { ...product };
    this.editingId = product.id ?? null;
    this.errorMessage.set('');
    this.successMessage.set('');
  }

  deleteProduct(id: number): void {
    if (!confirm('Voulez-vous supprimer ce produit ?')) {
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');

    this.productService.deleteProduct(id).subscribe({
      next: () => {
        this.successMessage.set('Produit supprime avec succes.');
        if (this.editingId === id) {
          this.resetForm();
        }
        this.loadProducts();
      },
      error: () => this.errorMessage.set('Erreur lors de la suppression.')
    });
  }

  resetForm(): void {
    this.product = { name: '', price: 0 };
    this.editingId = null;
  }
}
