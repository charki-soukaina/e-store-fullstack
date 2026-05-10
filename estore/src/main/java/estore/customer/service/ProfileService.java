package estore.customer.service;

import estore.customer.dto.ProfileRequest;
import estore.customer.dto.ProfileResponse;
import estore.customer.entity.Profile;
import estore.customer.entity.User;
import estore.customer.repository.ProfileRepository;
import estore.customer.repository.UserRepository;
import estore.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class ProfileService {

    private final ProfileRepository profileRepository;
    private final UserRepository userRepository;

    public ProfileService(ProfileRepository profileRepository, UserRepository userRepository) {
        this.profileRepository = profileRepository;
        this.userRepository = userRepository;
    }

    public ProfileResponse getProfile(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Utilisateur introuvable"));

        Profile profile = profileRepository.findByUser(user)
                .orElseThrow(() -> new ResourceNotFoundException("Profil introuvable"));

        return new ProfileResponse(
                user.getId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                profile.getPhone(),
                profile.getCity(),
                profile.getCountry(),
                profile.getAddress()
        );
    }

    public ProfileResponse updateProfile(Long userId, ProfileRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Utilisateur introuvable"));

        Profile profile = profileRepository.findByUser(user)
                .orElseThrow(() -> new ResourceNotFoundException("Profil introuvable"));

        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());

        profile.setPhone(request.getPhone());
        profile.setCity(request.getCity());
        profile.setCountry(request.getCountry());
        profile.setAddress(request.getAddress());

        userRepository.save(user);
        Profile updatedProfile = profileRepository.save(profile);

        return new ProfileResponse(
                user.getId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                updatedProfile.getPhone(),
                updatedProfile.getCity(),
                updatedProfile.getCountry(),
                updatedProfile.getAddress()
        );
    }
}