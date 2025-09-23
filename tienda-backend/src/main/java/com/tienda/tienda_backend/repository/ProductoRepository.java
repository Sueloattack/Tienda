package com.tienda.tienda_backend.repository;

import com.tienda.tienda_backend.entity.Producto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductoRepository extends JpaRepository<Producto, Long> {
    List<Producto> findByNombreContainingIgnoreCase(String nombre);
    List<Producto> findByMarcaContainingIgnoreCase(String marca);
    List<Producto> findByCategoriaContainingIgnoreCase(String categoria);
}