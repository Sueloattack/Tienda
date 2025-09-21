import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '../producto'; // Importamos la interfaz Producto
import { ProductoCardComponent } from '../producto-card/producto-card.component'; // Importamos el subcomponente
import { ProductoService } from '../producto.service'; // Importamos el servicio

@Component({
  selector: 'app-producto-list',
  standalone: true,
  imports: [CommonModule, ProductoCardComponent],
  templateUrl: './producto-list.component.html',
  styleUrl: './producto-list.component.css'
})
export class ProductoListComponent implements OnInit {
  // Inicializamos la propiedad como un array vacío
  productos: Producto[] = [];

  // Inyectamos el servicio en el constructor
  constructor(private productoService: ProductoService) {}

  // Usamos ngOnInit para obtener los datos del servicio
  ngOnInit(): void {
    this.productoService.getProductos().subscribe((data: Producto[]) => {
      console.log('Productos recibidos:', data);
      this.productos = data;
    });
  }
}