package estore.inventory.repository;

import estore.inventory.entity.Inventory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface InventoryRepository extends JpaRepository<Inventory, Long> {

    // Trouver le stock d'un produit par son ID
    // Spring génère automatiquement : SELECT * FROM inventories WHERE product_id = ?
    Optional<Inventory> findByProductId(Long productId);

    // Vérifier si un stock existe déjà pour ce produit
    boolean existsByProductId(Long productId);
}