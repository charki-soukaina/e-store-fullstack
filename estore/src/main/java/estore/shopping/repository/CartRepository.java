package estore.shopping.repository;

import estore.shopping.entity.Cart;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface CartRepository extends JpaRepository<Cart, Long> {

    // Retrouver le panier d'un utilisateur par son ID
    // Très important : on appelle ça à chaque fois qu'un user interagit avec son panier
    Optional<Cart> findByUserId(Long userId);

    // Vérifier si un user a déjà un panier
    boolean existsByUserId(Long userId);
}
