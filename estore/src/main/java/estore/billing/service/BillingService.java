package estore.billing.service;

import estore.billing.dto.*;
import estore.billing.entity.Order;
import estore.billing.entity.OrderItem;
import estore.billing.repository.OrderRepository;
import estore.inventory.service.InventoryService;
import estore.shopping.entity.Cart;
import estore.shopping.entity.CartItem;
import estore.shopping.repository.CartRepository;
import estore.shopping.service.ShoppingService;
import estore.customer.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BillingService {

    private final OrderRepository orderRepository;
    private final CartRepository cartRepository;
    private final InventoryService inventoryService;
    private final ShoppingService shoppingService;
    private final UserRepository userRepository;

    // Créer une commande depuis le panier — c'est l'action la plus importante !
    @Transactional
    public OrderResponse createOrder(Long userId) {

        // Étape 1 : récupérer le panier de l'utilisateur
        Cart cart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Panier introuvable"));

        // Étape 2 : vérifier que le panier n'est pas vide
        if (cart.getItems().isEmpty()) {
            throw new RuntimeException("Impossible de commander : votre panier est vide");
        }

        // Étape 3 : vérifier le stock pour CHAQUE article avant de commencer
        // On vérifie tout d'abord pour ne pas diminuer le stock d'un produit
        // si un autre produit du panier n'a pas assez de stock
        for (CartItem item : cart.getItems()) {
            if (!inventoryService.isAvailable(item.getProduct().getId(), item.getQuantity())) {
                throw new RuntimeException(
                        "Stock insuffisant pour : " + item.getProduct().getName()
                                + ". Veuillez modifier votre panier.");
            }
        }

        // Étape 4 : créer la commande
        var user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));

        Order order = new Order();
        order.setUser(user);
        order.setStatus("PENDING");

        // Étape 5 : créer les lignes de commande en copiant le prix actuel
        double total = 0.0;
        for (CartItem cartItem : cart.getItems()) {
            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setProduct(cartItem.getProduct());
            orderItem.setQuantity(cartItem.getQuantity());
            // On copie le prix maintenant — il ne changera plus pour cette commande
            orderItem.setPriceAtOrder(cartItem.getProduct().getPrice());
            order.getItems().add(orderItem);

            total += cartItem.getProduct().getPrice() * cartItem.getQuantity();
        }

        order.setTotalAmount(total);
        Order savedOrder = orderRepository.save(order);

        // Étape 6 : diminuer le stock pour chaque article commandé
        for (CartItem cartItem : cart.getItems()) {
            inventoryService.decreaseStock(
                    cartItem.getProduct().getId(),
                    cartItem.getQuantity()
            );
        }

        // Étape 7 : vider le panier
        shoppingService.clearCart(userId);

        return toOrderResponse(savedOrder);
    }

    // Récupérer toutes les commandes d'un utilisateur (historique)
    public List<OrderResponse> getUserOrders(Long userId) {
        return orderRepository.findByUserIdOrderByOrderedAtDesc(userId)
                .stream()
                .map(this::toOrderResponse)
                .collect(Collectors.toList());
    }

    // Récupérer le détail d'une commande spécifique
    public OrderResponse getOrderById(Long orderId, Long userId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Commande introuvable"));

        // Sécurité : vérifier que cette commande appartient bien à cet utilisateur
        if (!order.getUser().getId().equals(userId)) {
            throw new RuntimeException("Cette commande ne vous appartient pas");
        }

        return toOrderResponse(order);
    }

    // Convertir Order en OrderResponse (DTO)
    private OrderResponse toOrderResponse(Order order) {
        List<OrderItemResponse> itemResponses = order.getItems().stream()
                .map(item -> new OrderItemResponse(
                        item.getProduct().getId(),
                        item.getProduct().getName(),
                        item.getProduct().getImageUrl(),
                        item.getQuantity(),
                        item.getPriceAtOrder(),
                        item.getPriceAtOrder() * item.getQuantity()
                ))
                .collect(Collectors.toList());

        return new OrderResponse(
                order.getId(),
                order.getUser().getId(),
                order.getStatus(),
                order.getTotalAmount(),
                itemResponses,
                order.getOrderedAt()
        );
    }
}