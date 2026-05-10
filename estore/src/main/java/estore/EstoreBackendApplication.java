package estore;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

// @SpringBootApplication = la combinaison de 3 annotations importantes :
// 1. @Configuration : cette classe peut définir des beans Spring
// 2. @EnableAutoConfiguration : Spring configure automatiquement tout ce dont il a besoin
// 3. @ComponentScan : Spring scan tous les sous-packages de com.estore
//    pour trouver tes @Entity, @Service, @Repository, @RestController, etc.
@SpringBootApplication
public class EstoreBackendApplication {

    public static void main(String[] args) {
        // Cette ligne démarre tout le contexte Spring Boot
        // Elle va : lancer le serveur Tomcat sur le port 8080,
        // se connecter à MySQL et MongoDB,
        // créer toutes les tables JPA automatiquement,
        // et exécuter ton DataInitializer pour insérer les données de démo
        SpringApplication.run(EstoreBackendApplication.class, args);
    }
}
