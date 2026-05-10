package estore.billing.repository;

import estore.billing.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    // Récupérer toutes les commandes d'un utilisateur, triées par date (plus récente en premier)
    List<Order> findByUserIdOrderByOrderedAtDesc(Long userId);
}