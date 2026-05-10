package estore.billing.entity;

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
@Table(name = "orders")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // La commande appartient à un utilisateur
    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    // Le montant total calculé et sauvegardé au moment de la commande
    @Column(nullable = false)
    private Double totalAmount;

    // Statut de la commande : PENDING, CONFIRMED, SHIPPED, DELIVERED, CANCELLED
    @Column(nullable = false)
    private String status = "PENDING";

    // Les lignes de la commande
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<OrderItem> items = new ArrayList<>();

    @CreationTimestamp
    private LocalDateTime orderedAt;
}