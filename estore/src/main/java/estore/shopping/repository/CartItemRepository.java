package estore.shopping.repository;

import estore.shopping.entity.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface CartItemRepository extends JpaRepository<CartItem, Long> {

    // Retrouver une ligne spécifique dans un panier pour un produit donné
    // Utile pour savoir si le produit est déjà dans le panier
    // (dans ce cas on met à jour la quantité plutôt que d'ajouter une nouvelle ligne)
    Optional<CartItem> findByCartIdAndProductId(Long cartId, Long productId);
    void deleteByCartIdAndProductId(Long cartId, Long productId);
}
