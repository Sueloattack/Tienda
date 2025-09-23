import { Component, Input, Output, EventEmitter } from '@angular/core';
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
  @Output() edit = new EventEmitter<Producto>();
  @Output() delete = new EventEmitter<number>();

  isExpanded: boolean = false; // Controla la expansión de la tarjeta

  onEdit() {
    this.edit.emit(this.producto);
  }

  onDelete() {
    this.delete.emit(this.producto.id);
  }

  toggleExpand() {
    this.isExpanded = !this.isExpanded;
  }
}