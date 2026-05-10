package estore.reviewMongoDB.document;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Document(collection = "product_reviews")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductReview {

    @Id
    private String id;

    private Long productId;
    private Long userId;
    private String username;

    @NotBlank(message = "Le commentaire ne peut pas être vide")
    private String comment;

    // rating déclaré UNE SEULE FOIS — c'était ça le problème
    @Min(value = 1, message = "La note minimale est 1")
    @Max(value = 5, message = "La note maximale est 5")
    private Integer rating;

    private LocalDateTime createdAt = LocalDateTime.now();
}