package estore.billing.controller;

import estore.billing.dto.OrderResponse;
import estore.billing.service.BillingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class BillingController {

    private final BillingService billingService;

    // POST /api/orders/{userId}
    // Créer une commande depuis le panier de l'utilisateur
    @PostMapping("/{userId}")
    public ResponseEntity<OrderResponse> createOrder(@PathVariable Long userId) {
        return ResponseEntity.status(201).body(billingService.createOrder(userId));
    }

    // GET /api/orders/{userId}/history
    // Récupérer l'historique des commandes d'un utilisateur
    @GetMapping("/{userId}/orders")
    public ResponseEntity<List<OrderResponse>> getUserOrders(@PathVariable Long userId) {
        return ResponseEntity.ok(billingService.getUserOrders(userId));
    }

    // GET /api/orders/{userId}/{orderId}
    // Récupérer le détail d'une commande
    @GetMapping("/{userId}/{orderId}")
    public ResponseEntity<OrderResponse> getOrderDetail(
            @PathVariable Long userId,
            @PathVariable Long orderId) {
        return ResponseEntity.ok(billingService.getOrderById(orderId, userId));
    }
}