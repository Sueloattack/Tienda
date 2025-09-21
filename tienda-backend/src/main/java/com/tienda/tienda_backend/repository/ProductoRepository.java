package com.tienda.tienda_backend.repository;

import com.tienda.tienda_backend.entity.Producto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductoRepository extends JpaRepository<Producto, Long> {
    // Métodos CRUD básicos (save, findById, findAll, deleteById) ya disponibles
}
