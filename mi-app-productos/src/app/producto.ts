// src/app/producto.ts
export interface Producto {
  id: number;
  nombre: string;
  marca: string; // Nuevo campo
  categoria: string; // Nuevo campo
  precio: number;
  stock: number; // Nuevo campo
  imagenUrl: string;
}