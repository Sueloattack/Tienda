import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductoService } from '../producto.service'; // Importamos el servicio
import { ActivatedRoute, Router } from '@angular/router'; // Importamos ActivatedRoute y Router
import { Producto } from '../producto'; // Importamos la interfaz Producto

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './producto-form.component.html',
  styleUrls: ['./producto-form.component.css']
})
export class ProductoFormComponent implements OnInit {
  productoForm: FormGroup;
  isEditMode: boolean = false;
  productoId: number | null = null;

  // Inyectamos FormBuilder, ProductoService, ActivatedRoute y Router
  constructor(
    private fb: FormBuilder,
    private productoService: ProductoService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.productoForm = this.fb.group({
      id: [null],
      nombre: ['', Validators.required],
      marca: ['', Validators.required], // Nuevo campo
      categoria: ['', Validators.required], // Nuevo campo
      precio: [null, [Validators.required, Validators.min(0)]],
      stock: [null, [Validators.required, Validators.min(0)]], // Nuevo campo
      imagenUrl: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.productoId = +id; // Convertir a número
        this.productoService.getProductoById(this.productoId).subscribe(producto => {
          if (producto) {
            this.productoForm.patchValue(producto);
          }
        });
      }
    });
  }

  onSubmit() {
    if (this.productoForm.valid) {
      const producto: Producto = this.productoForm.value;
      if (this.isEditMode) {
        this.productoService.updateProducto(producto).subscribe(response => {
          console.log('Producto actualizado:', response);
          this.router.navigate(['/productos']); // Volver a la lista
        });
      } else {
        this.productoService.addProducto(producto).subscribe(response => {
          console.log('Producto añadido:', response);
          this.productoForm.reset(); // Reseteamos el formulario
          this.router.navigate(['/productos']); // Volver a la lista
        });
      }
    }
  }

  onCancel(): void {
    this.router.navigate(['/productos']); // Navegar de vuelta a la lista de productos
  }
}