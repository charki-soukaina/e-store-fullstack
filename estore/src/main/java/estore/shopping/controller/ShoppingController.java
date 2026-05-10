package estore.shopping.controller;

import estore.shopping.dto.*;
import estore.shopping.service.ShoppingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ShoppingController {

    private final ShoppingService shoppingService;

    // GET /api/cart/{userId}
    // Récupérer le panier d'un utilisateur
    @GetMapping("/{userId}")
    public ResponseEntity<CartResponse> getCart(@PathVariable Long userId) {
        return ResponseEntity.ok(shoppingService.getCart(userId));
    }

    // POST /api/cart/{userId}/add
    // Ajouter un produit au panier
    @PostMapping("/{userId}/add")
    public ResponseEntity<CartResponse> addToCart(
            @PathVariable Long userId,
            @Valid @RequestBody AddToCartRequest request) {
        return ResponseEntity.ok(shoppingService.addToCart(userId, request));
    }

    // PUT /api/cart/{userId}/item/{itemId}?quantity=3
    // Modifier la quantité d'un article
    @PutMapping("/{userId}/item/{itemId}")
    public ResponseEntity<CartResponse> updateQuantity(
            @PathVariable Long userId,
            @PathVariable Long itemId,
            @RequestParam Integer quantity) {
        return ResponseEntity.ok(shoppingService.updateQuantity(userId, itemId, quantity));
    }

    // DELETE /api/cart/{userId}/item/{itemId}
    // Supprimer un article du panier
    @DeleteMapping("/{userId}/item/{itemId}")
    public ResponseEntity<CartResponse> removeItem(
            @PathVariable Long userId,
            @PathVariable Long itemId) {
        return ResponseEntity.ok(shoppingService.removeFromCart(userId, itemId));
    }
}