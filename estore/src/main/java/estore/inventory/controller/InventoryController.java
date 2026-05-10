package estore.inventory.controller;

import estore.inventory.entity.Inventory;
import estore.inventory.service.InventoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/inventory")
@RequiredArgsConstructor
// @CrossOrigin permet à React (qui tourne sur un port différent) d'appeler cette API
@CrossOrigin(origins = "*")
public class InventoryController {

    private final InventoryService inventoryService;

    // POST /api/inventory/{productId}?quantity=15
    // Ajouter un stock pour un produit
    @PostMapping("/{productId}")
    public ResponseEntity<Inventory> addStock(
            @PathVariable Long productId,
            @RequestParam Integer quantity) {
        return ResponseEntity.ok(inventoryService.addStock(productId, quantity));
    }

    // PUT /api/inventory/{productId}?quantity=20
    // Modifier la quantité en stock
    @PutMapping("/{productId}")
    public ResponseEntity<Inventory> updateStock(
            @PathVariable Long productId,
            @RequestParam Integer quantity) {
        return ResponseEntity.ok(inventoryService.updateStock(productId, quantity));
    }

    // GET /api/inventory/{productId}
    // Consulter le stock d'un produit
    @GetMapping("/{productId}")
    public ResponseEntity<Inventory> getStock(@PathVariable Long productId) {
        return ResponseEntity.ok(inventoryService.getStock(productId));
    }

    // GET /api/inventory/{productId}/available?quantity=5
    // Vérifier si une quantité est disponible
    @GetMapping("/{productId}/available")
    public ResponseEntity<Boolean> checkAvailability(
            @PathVariable Long productId,
            @RequestParam Integer quantity) {
        return ResponseEntity.ok(inventoryService.isAvailable(productId, quantity));
    }
}