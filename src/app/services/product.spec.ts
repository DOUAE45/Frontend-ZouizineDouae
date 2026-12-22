import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ProductService } from './product';

describe('ProductService', () => {
  let service: ProductService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(ProductService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('uses the same-origin CRUD endpoints', () => {
    const product = { name: 'Test', price: 10 };
    service.getProducts().subscribe();
    http.expectOne({ method: 'GET', url: '/api/products' }).flush([]);
    service.addProduct(product).subscribe();
    http.expectOne({ method: 'POST', url: '/api/products' }).flush({ id: 1, ...product });
    service.updateProduct(1, product).subscribe();
    http.expectOne({ method: 'PUT', url: '/api/products/1' }).flush({ id: 1, ...product });
    service.deleteProduct(1).subscribe();
    http.expectOne({ method: 'DELETE', url: '/api/products/1' }).flush(null);
  });
});