package estore.inventory.service;

import estore.inventory.entity.Inventory;
import estore.inventory.repository.InventoryRepository;
import estore.catalog.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class InventoryService {

    private final InventoryRepository inventoryRepository;
    private final ProductRepository productRepository;

    // Ajouter un stock pour un produit (appelé quand Bekkous crée un produit)
    public Inventory addStock(Long productId, Integer quantity) {
        // Vérifier que le produit existe
        var product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Produit introuvable avec l'id : " + productId));

        // Vérifier qu'il n'y a pas déjà un stock pour ce produit
        if (inventoryRepository.existsByProductId(productId)) {
            throw new RuntimeException("Un stock existe déjà pour ce produit");
        }

        if (quantity < 0) {
            throw new RuntimeException("La quantité ne peut pas être négative");
        }

        Inventory inventory = new Inventory();
        inventory.setProduct(product);
        inventory.setQuantity(quantity);

        return inventoryRepository.save(inventory);
    }

    // Modifier la quantité en stock (admin)
    public Inventory updateStock(Long productId, Integer newQuantity) {
        Inventory inventory = inventoryRepository.findByProductId(productId)
                .orElseThrow(() -> new RuntimeException("Stock introuvable pour le produit : " + productId));

        if (newQuantity < 0) {
            throw new RuntimeException("La quantité ne peut pas être négative");
        }

        inventory.setQuantity(newQuantity);
        return inventoryRepository.save(inventory);
    }

    // Consulter le stock d'un produit
    public Inventory getStock(Long productId) {
        return inventoryRepository.findByProductId(productId)
                .orElseThrow(() -> new RuntimeException("Stock introuvable pour le produit : " + productId));
    }

    // Vérifier si la quantité demandée est disponible
    // Cette méthode sera appelée par le ShoppingService et le BillingService
    public boolean isAvailable(Long productId, Integer requestedQuantity) {

        if (requestedQuantity <= 0) {
            return false;
        }

        return inventoryRepository.findByProductId(productId)
                .map(inv -> inv.getQuantity() >= requestedQuantity)
                .orElse(false);
    }

    // Diminuer le stock après une commande confirmée
    // Cette méthode sera appelée par le BillingService
    public void decreaseStock(Long productId, Integer quantity) {
        Inventory inventory = inventoryRepository.findByProductId(productId)
                .orElseThrow(() -> new RuntimeException("Stock introuvable pour le produit : " + productId));

        if (inventory.getQuantity() < quantity) {
            throw new RuntimeException("Stock insuffisant : "
                    + inventory.getQuantity() + " disponible(s), "
                    + quantity + " demandé(s)");
        }

        inventory.setQuantity(inventory.getQuantity() - quantity);
        inventoryRepository.save(inventory);
    }
}
