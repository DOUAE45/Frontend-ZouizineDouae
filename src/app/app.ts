import { Component } from '@angular/core';
import { Products } from './pages/products/products';

@Component({
  imports: [Products],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html'
})
export class App {}
