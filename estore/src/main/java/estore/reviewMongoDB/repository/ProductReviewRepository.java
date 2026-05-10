package estore.reviewMongoDB.repository;

import estore.reviewMongoDB.document.ProductReview;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

// MongoRepository fonctionne exactement comme JpaRepository
// mais pour MongoDB — même logique, syntaxe identique !
@Repository
public interface ProductReviewRepository extends MongoRepository<ProductReview, String> {

    // Récupérer tous les avis d'un produit, du plus récent au plus ancien
    List<ProductReview> findByProductIdOrderByCreatedAtDesc(Long productId);
}