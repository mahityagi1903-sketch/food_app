package com.training.food.foodapp.service;

import com.training.food.foodapp.domain.User;
import com.training.food.foodapp.dto.LoginRequest;
import com.training.food.foodapp.dto.LoginResponse;
import com.training.food.foodapp.repo.UserRepo;
import com.training.food.foodapp.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepo userRepo;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final UserDetailsService userDetailsService;

    @Override
    public User register(User user) {
        if (user == null || user.getName() == null || user.getName().isBlank()
                || user.getPassword() == null || user.getPassword().isBlank()) {
            throw new IllegalArgumentException("name and password are required");
        }


        // Check if user already exists
        if (userRepo.findByName(user.getName()).isPresent()) {
            throw new RuntimeException("User already exists");
        }

        // Encode password before saving
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepo.save(user);
    }

    @Override
    public LoginResponse login(LoginRequest loginRequest) {
        if (loginRequest == null || loginRequest.getName() == null || loginRequest.getName().isBlank()
                || loginRequest.getPassword() == null || loginRequest.getPassword().isBlank()) {
            throw new IllegalArgumentException("name and password are required");
        }

        try {
            // Authenticate user
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            loginRequest.getName(),
                            loginRequest.getPassword()
                    )
            );
        } catch (BadCredentialsException e) {
            throw new RuntimeException("Invalid username or password");
        }

        // Load user details and generate token
        final UserDetails userDetails = userDetailsService.loadUserByUsername(loginRequest.getName());
        final String jwt = jwtUtil.generateToken(userDetails);

        // Get user from database for additional info
        User user = userRepo.findByName(loginRequest.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        return new LoginResponse(jwt, user.getName(), user.getRole(), user.getId());
    }
}

