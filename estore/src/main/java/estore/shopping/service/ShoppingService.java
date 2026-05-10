package estore.shopping.service;

import estore.catalog.entity.Product;
import estore.catalog.repository.ProductRepository;
import estore.customer.repository.UserRepository;
import estore.inventory.service.InventoryService;
import estore.shopping.dto.*;
import estore.shopping.entity.Cart;
import estore.shopping.entity.CartItem;
import estore.shopping.repository.CartItemRepository;
import estore.shopping.repository.CartRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ShoppingService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final InventoryService inventoryService; // ← on appelle l'Inventory ici !

    // Récupérer le panier d'un utilisateur
    // Si l'utilisateur n'a pas encore de panier, on en crée un vide
    public CartResponse getCart(Long userId) {
        Cart cart = cartRepository.findByUserId(userId)
                .orElseGet(() -> createEmptyCart(userId));
        return toCartResponse(cart);
    }

    // Ajouter un produit au panier
    // @Transactional garantit que si une erreur arrive au milieu,
    // tout est annulé — on ne se retrouve pas avec un état incohérent
    @Transactional
    public CartResponse addToCart(Long userId, AddToCartRequest request) {

        // Étape 1 : vérifier que le produit existe
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException(
                        "Produit introuvable avec l'id : " + request.getProductId()));

        // Étape 2 : vérifier que le stock est suffisant
        // On appelle directement le service Inventory qu'on a déjà codé !
        if (!inventoryService.isAvailable(request.getProductId(), request.getQuantity())) {
            throw new RuntimeException(
                    "Stock insuffisant pour le produit : " + product.getName());
        }

        // Étape 3 : récupérer ou créer le panier de l'utilisateur
        Cart cart = cartRepository.findByUserId(userId)
                .orElseGet(() -> createEmptyCart(userId));

        // Étape 4 : vérifier si ce produit est déjà dans le panier
        // Si oui → on ajoute à la quantité existante
        // Si non → on crée une nouvelle ligne
        var existingItem = cartItemRepository
                .findByCartIdAndProductId(cart.getId(), request.getProductId());

        if (existingItem.isPresent()) {
            // Le produit est déjà dans le panier, on augmente la quantité
            CartItem item = existingItem.get();
            int newQuantity = item.getQuantity() + request.getQuantity();

            // Re-vérifier le stock avec la nouvelle quantité totale
            if (!inventoryService.isAvailable(request.getProductId(), newQuantity)) {
                throw new RuntimeException("Stock insuffisant pour cette quantité totale");
            }

            item.setQuantity(newQuantity);
            cartItemRepository.save(item);
        } else {
            // Le produit n'est pas encore dans le panier, on crée une nouvelle ligne
            CartItem newItem = new CartItem();
            newItem.setCart(cart);
            newItem.setProduct(product);
            newItem.setQuantity(request.getQuantity());
            cartItemRepository.save(newItem);
            cart.getItems().add(newItem);
        }

        return toCartResponse(cartRepository.save(cart));
    }

    // Modifier la quantité d'un article dans le panier
    @Transactional
    public CartResponse updateQuantity(Long userId, Long itemId, Integer newQuantity) {

        if (newQuantity < 1) {
            throw new RuntimeException("La quantité doit être au moins 1");
        }

        CartItem item = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Article introuvable dans le panier"));

        // Vérifier que l'item appartient bien au panier de cet utilisateur
        if (!item.getCart().getUser().getId().equals(userId)) {
            throw new RuntimeException("Cet article n'appartient pas à votre panier");
        }

        // Vérifier le stock pour la nouvelle quantité
        if (!inventoryService.isAvailable(item.getProduct().getId(), newQuantity)) {
            throw new RuntimeException("Stock insuffisant pour cette quantité");
        }

        item.setQuantity(newQuantity);
        cartItemRepository.save(item);

        Cart cart = cartRepository.findByUserId(userId).get();
        return toCartResponse(cart);
    }

    // Supprimer un article du panier
    @Transactional
    public CartResponse removeFromCart(Long userId, Long itemId) {

        CartItem item = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Article introuvable dans le panier"));

        if (!item.getCart().getUser().getId().equals(userId)) {
            throw new RuntimeException("Cet article n'appartient pas à votre panier");
        }

        Cart cart = item.getCart();

        cart.getItems().removeIf(cartItem -> cartItem.getId().equals(itemId));

        cartRepository.save(cart);

        return toCartResponse(cart);
    }

    // Vider complètement le panier (appelé après validation de commande)
    @Transactional
    public void clearCart(Long userId) {
        Cart cart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Panier introuvable"));
        cart.getItems().clear();
        cartRepository.save(cart);
    }

    // =================== MÉTHODES PRIVÉES ===================

    // Créer un panier vide pour un utilisateur
    private Cart createEmptyCart(Long userId) {
        var user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));
        Cart cart = new Cart();
        cart.setUser(user);
        return cartRepository.save(cart);
    }

    // Convertir l'entité Cart en CartResponse (DTO)
    // On ne renvoie jamais directement l'entité — toujours un DTO propre
    private CartResponse toCartResponse(Cart cart) {
        List<CartItemResponse> itemResponses = cart.getItems().stream()
                .map(item -> new CartItemResponse(
                        item.getId(),
                        item.getProduct().getId(),
                        item.getProduct().getName(),
                        item.getProduct().getImageUrl(),
                        item.getProduct().getPrice(),
                        item.getQuantity(),
                        item.getProduct().getPrice() * item.getQuantity()
                ))
                .collect(Collectors.toList());

        int totalItems = cart.getItems().stream()
                .mapToInt(CartItem::getQuantity)
                .sum();

        return new CartResponse(
                cart.getId(),
                cart.getUser().getId(),
                itemResponses,
                cart.getTotal(),
                totalItems
        );
    }
}
