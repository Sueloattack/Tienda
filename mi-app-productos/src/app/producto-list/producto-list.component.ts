import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Importamos FormsModule
import { Producto } from '../producto'; // Importamos la interfaz Producto
import { ProductoCardComponent } from '../producto-card/producto-card.component'; // Importamos el subcomponente
import { ProductoService } from '../producto.service'; // Importamos el servicio
import { Router } from '@angular/router'; // Importamos Router

@Component({
  selector: 'app-producto-list',
  standalone: true,
  imports: [CommonModule, ProductoCardComponent, FormsModule], // Añadimos FormsModule
  templateUrl: './producto-list.component.html',
  styleUrl: './producto-list.component.css'
})
export class ProductoListComponent implements OnInit {
  // Inicializamos la propiedad como un array vacío
  productos: Producto[] = [];
  showConfirmDelete: boolean = false;
  productIdToDelete: number | null = null;
  searchTerm: string = ''; // Propiedad para el término de búsqueda
  selectedMarca: string = ''; // Nuevo filtro por marca
  selectedCategoria: string = ''; // Nuevo filtro por categoría
  availableMarcas: string[] = []; // Marcas únicas para el selector
  availableCategorias: string[] = []; // Categorías únicas para el selector

  // Inyectamos el servicio y el Router en el constructor
  constructor(private productoService: ProductoService, private router: Router) {}

  // Usamos ngOnInit para obtener los datos del servicio
  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productoService.searchProductos(this.searchTerm, this.selectedMarca, this.selectedCategoria).subscribe((data: Producto[]) => {
      console.log('Productos recibidos:', data);
      this.productos = data;
      this.extractUniqueFilters(data);
    });
  }

  extractUniqueFilters(productos: Producto[]): void {
    const marcas = new Set<string>();
    const categorias = new Set<string>();
    productos.forEach(producto => {
      if (producto.marca) marcas.add(producto.marca);
      if (producto.categoria) categorias.add(producto.categoria);
    });
    this.availableMarcas = Array.from(marcas).sort();
    this.availableCategorias = Array.from(categorias).sort();
  }

  onSearch(): void {
    this.loadProducts(); // Recargar productos con los filtros actuales
  }

  onAddProduct(): void {
    this.router.navigate(['/productos/nuevo']);
  }

  onEditProduct(producto: Producto): void {
    this.router.navigate(['/productos/editar', producto.id]);
  }

  onDeleteProduct(id: number): void {
    this.productIdToDelete = id;
    this.showConfirmDelete = true;
  }

  confirmDelete(): void {
    if (this.productIdToDelete !== null) {
      this.productoService.deleteProducto(this.productIdToDelete).subscribe(() => {
        console.log('Producto eliminado con ID:', this.productIdToDelete);
        this.loadProducts(); // Recargar la lista de productos
        this.cancelDelete(); // Ocultar el diálogo de confirmación
      });
    }
  }

  cancelDelete(): void {
    this.showConfirmDelete = false;
    this.productIdToDelete = null;
  }
}