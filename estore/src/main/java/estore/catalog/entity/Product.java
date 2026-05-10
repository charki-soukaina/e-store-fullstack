package estore.catalog.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Le nom est obligatoire")
    @Column(nullable = false)
    private String name;

    @NotBlank(message = "La description est obligatoire")
    private String description;

    @NotNull(message = "Le prix est obligatoire")
    @Min(value = 0, message = "Le prix doit être positif")
    private Double price;

    // ← CHAMP AJOUTÉ : c'est lui qui génère getImageUrl() et setImageUrl()
    // Il stocke le chemin vers la photo du produit, ex: "/images/luminaires/lampe-rotin.jpg"
    private String imageUrl;

    @ManyToOne
    @JoinColumn(name = "category_id")
    private Category category;

    // Constructeur vide — obligatoire pour JPA
    public Product() {}

    // Constructeur COMPLET avec imageUrl — utilisé dans DataInitializer
    public Product(Long id, String name, String description,
                   Double price, String imageUrl, Category category) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.imageUrl = imageUrl;  // ← ajouté ici aussi
        this.category = category;
    }

    // Getters existants — inchangés
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getDescription() { return description; }
    public Double getPrice() { return price; }
    public Category getCategory() { return category; }

    // Getter AJOUTÉ pour imageUrl
    public String getImageUrl() { return imageUrl; }

    // Setters existants — inchangés
    public void setId(Long id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setDescription(String description) { this.description = description; }
    public void setPrice(Double price) { this.price = price; }
    public void setCategory(Category category) { this.category = category; }

    // Setter AJOUTÉ pour imageUrl
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
}