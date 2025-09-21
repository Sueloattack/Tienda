package com.tienda.tienda_backend.controller;

import com.tienda.tienda_backend.entity.Producto;
import com.tienda.tienda_backend.repository.ProductoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/productos")
public class ProductoController {

    @Autowired
    private ProductoRepository productoRepository;

    // Listar todos los productos
    @GetMapping
    public List<Producto> listar() {
        return productoRepository.findAll();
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
        producto.setPrecio(productoDatos.getPrecio());
        producto.setImagenUrl(productoDatos.getImagenUrl());
        return productoRepository.save(producto);
    }

    // Eliminar producto
    @DeleteMapping("/{id}")
    public String eliminar(@PathVariable Long id) {
        productoRepository.deleteById(id);
        return "Producto eliminado con id " + id;
    }
}
