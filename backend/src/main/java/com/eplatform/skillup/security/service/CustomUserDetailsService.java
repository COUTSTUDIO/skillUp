package com.eplatform.skillup.security.service;
import com.eplatform.skillup.auth.entity.User;
import com.eplatform.skillup.auth.enums.Role;
import com.eplatform.skillup.auth.repository.UserRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class CustomUserDetailsService implements UserDetailsService {
    private final UserRepository userRepository;

    public CustomUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {

        return (UserDetails) userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found"));
    }
    public User findOrCreateOAuthUser(String email, String name, Role role) {

        Optional<User> existingUser =
                userRepository.findByEmail(email);

        if (existingUser.isPresent()) {
            return existingUser.get();
        }

        User user = new User();

        user.setEmail(email);
        user.setFullName(name);
        user.setRole(role);
        // OAuth users don't have a local password
        user.setPassword(null);
        user.setAuthProvider(User.AuthProvider.GOOGLE);

        return userRepository.save(user);
    }
}
