package estore.customer.service;

import estore.customer.dto.LoginRequest;
import estore.customer.dto.RegisterRequest;
import estore.customer.dto.AuthResponse;
import estore.customer.entity.Profile;
import estore.customer.entity.User;
import estore.customer.repository.ProfileRepository;
import estore.customer.repository.UserRepository;
import estore.exception.BadRequestException;
import estore.exception.EmailAlreadyExistsException;
import estore.exception.ResourceNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final ProfileRepository profileRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository,
                       ProfileRepository profileRepository,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.profileRepository = profileRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public String register(RegisterRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new EmailAlreadyExistsException("Cet email existe déjà");
        }

        User user = new User();
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        User savedUser = userRepository.save(user);

        Profile profile = new Profile();
        profile.setPhone(request.getPhone());
        profile.setCity(request.getCity());
        profile.setCountry(request.getCountry());
        profile.setAddress(request.getAddress());
        profile.setUser(savedUser);

        profileRepository.save(profile);

        return "Inscription réussie";
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("Utilisateur introuvable"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new BadRequestException("Mot de passe incorrect");
        }

        return new AuthResponse(
                user.getId(),
                user.getEmail(),
                "dummy-token"
        );
    }
}