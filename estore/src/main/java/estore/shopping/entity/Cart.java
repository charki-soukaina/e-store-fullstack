package estore.shopping.entity;

import estore.customer.entity.User;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "carts")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Cart {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Un panier appartient à UN utilisateur
    // Un utilisateur a UN seul panier actif à la fois
    @OneToOne
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    // Un panier contient PLUSIEURS lignes (CartItem)
    // CascadeType.ALL = si on supprime le panier, les lignes sont supprimées aussi
    // orphanRemoval = si on retire un item de la liste, il est supprimé en base
    @OneToMany(mappedBy = "cart", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<CartItem> items = new ArrayList<>();

    @CreationTimestamp
    private LocalDateTime createdAt;

    // Méthode utilitaire pour calculer le total du panier
    // On la met ici pour ne pas refaire ce calcul partout dans le code
    public Double getTotal() {
    return items.stream()
            .mapToDouble(item -> item.getProduct().getPrice() * item.getQuantity())
            .sum();
    }
}