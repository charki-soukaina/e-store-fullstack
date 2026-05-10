package estore.config;



import estore.catalog.entity.Category;
import estore.catalog.entity.Product;
import estore.catalog.repository.CategoryRepository;
import estore.catalog.repository.ProductRepository;
import estore.customer.entity.Profile;
import estore.customer.entity.User;
import estore.customer.repository.ProfileRepository;
import estore.customer.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ProfileRepository profileRepository;
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository,
                           ProfileRepository profileRepository,
                           CategoryRepository categoryRepository,
                           ProductRepository productRepository,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.profileRepository = profileRepository;
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {

        if (userRepository.count() == 0) {
            User user1 = new User();
            user1.setEmail("user1@gmail.com");
            user1.setPassword(passwordEncoder.encode("123456"));
            User savedUser1 = userRepository.save(user1);

            Profile profile1 = new Profile();
            profile1.setPhone("0611111111");
            profile1.setCity("Casablanca");
            profile1.setCountry("Maroc");
            profile1.setAddress("Hay Hassani");
            profile1.setUser(savedUser1);
            profileRepository.save(profile1);

            User user2 = new User();
            user2.setEmail("user2@gmail.com");
            user2.setPassword(passwordEncoder.encode("123456"));
            User savedUser2 = userRepository.save(user2);

            Profile profile2 = new Profile();
            profile2.setPhone("0622222222");
            profile2.setCity("Rabat");
            profile2.setCountry("Maroc");
            profile2.setAddress("Agdal");
            profile2.setUser(savedUser2);
            profileRepository.save(profile2);
        }


    }
}
