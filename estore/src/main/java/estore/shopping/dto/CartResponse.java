package estore.shopping.dto;

import lombok.Data;
import lombok.AllArgsConstructor;
import java.util.List;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CartResponse {
    private Long cartId;
    private Long userId;
    private List<CartItemResponse> items;
    private Double total; // total calculé de tout le panier
    private Integer itemCount; // nombre total d'articles
}