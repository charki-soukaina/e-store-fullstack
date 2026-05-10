package estore.reviewMongoDB.service;

import estore.catalog.repository.ProductRepository;
import estore.reviewMongoDB.document.ProductReview;
import estore.reviewMongoDB.dto.ReviewRequest;
import estore.reviewMongoDB.repository.ProductReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ProductReviewRepository reviewRepository;
    private final ProductRepository productRepository;

    // Ajouter un avis sur un produit
    public ProductReview addReview(ReviewRequest request) {

        // Vérifier que le produit existe avant d'ajouter l'avis
        productRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException(
                        "Produit introuvable avec l'id : " + request.getProductId()));

        ProductReview review = new ProductReview();
        review.setProductId(request.getProductId());
        review.setUserId(request.getUserId());
        review.setUsername(request.getUsername());
        review.setComment(request.getComment());
        review.setRating(request.getRating());

        return reviewRepository.save(review);
    }

    // Récupérer tous les avis d'un produit
    public List<ProductReview> getReviewsByProduct(Long productId) {
        return reviewRepository.findByProductIdOrderByCreatedAtDesc(productId);
    }
}
