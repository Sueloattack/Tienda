import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '../producto'; // Importamos la interfaz Producto

@Component({
  selector: 'app-producto-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './producto-card.component.html',
  styleUrl: './producto-card.component.css'
})
export class ProductoCardComponent {
  // Con @Input, este componente recibe un objeto 'producto' del componente padre
  @Input() producto!: Producto;
}