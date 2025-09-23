package com.tienda.tienda_backend.controller;

import com.tienda.tienda_backend.entity.Producto;
import com.tienda.tienda_backend.repository.ProductoRepository;
import com.tienda.tienda_backend.service.ProductoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/productos")
public class ProductoController {

    @Autowired
    private ProductoRepository productoRepository;

    @Autowired
    private ProductoService productoService;

    // Listar todos los productos o buscar por nombre, marca o categoría
    @GetMapping
    public List<Producto> searchProductos(
            @RequestParam(required = false) String nombre,
            @RequestParam(required = false) String marca,
            @RequestParam(required = false) String categoria) {

        if (nombre != null && !nombre.isEmpty()) {
            return productoService.searchProductosByName(nombre);
        } else if (marca != null && !marca.isEmpty()) {
            return productoService.searchProductosByMarca(marca);
        } else if (categoria != null && !categoria.isEmpty()) {
            return productoService.searchProductosByCategoria(categoria);
        } else {
            return productoService.getProductos();
        }
    }

    // Buscar producto por id
    @GetMapping("/{id}")
    public Optional<Producto> buscar(@PathVariable Long id) {
        return productoRepository.findById(id);
    }

    // Crear producto
    @PostMapping
    public Producto crear(@RequestBody Producto producto) {
        return productoRepository.save(producto);
    }

    // Actualizar producto
    @PutMapping("/{id}")
    public Producto actualizar(@PathVariable Long id, @RequestBody Producto productoDatos) {
        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
        producto.setNombre(productoDatos.getNombre());
        producto.setMarca(productoDatos.getMarca()); // Nuevo campo
        producto.setCategoria(productoDatos.getCategoria()); // Nuevo campo
        producto.setPrecio(productoDatos.getPrecio());
        producto.setStock(productoDatos.getStock()); // Nuevo campo
        producto.setImagenUrl(productoDatos.getImagenUrl());
        return productoRepository.save(producto);
    }

    // Eliminar producto
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        productoRepository.deleteById(id);
        return ResponseEntity.noContent().build(); // Devuelve 204 No Content
    }
}
