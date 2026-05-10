package estore.reviewMongoDB.controller;

import estore.reviewMongoDB.document.ProductReview;
import estore.reviewMongoDB.dto.ReviewRequest;
import estore.reviewMongoDB.service.ReviewService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ReviewController {

    private final ReviewService reviewService;

    // POST /api/reviews
    // Ajouter un avis sur un produit
    @PostMapping
    public ResponseEntity<ProductReview> addReview(@Valid @RequestBody ReviewRequest request) {
        return ResponseEntity.status(201).body(reviewService.addReview(request));
    }

    // GET /api/reviews/product/{productId}
    // Récupérer tous les avis d'un produit
    @GetMapping("/product/{productId}")
    public ResponseEntity<List<ProductReview>> getReviews(@PathVariable Long productId) {
        return ResponseEntity.ok(reviewService.getReviewsByProduct(productId));
    }
}