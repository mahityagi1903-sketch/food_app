package com.training.food.foodapp.service;

import com.training.food.foodapp.domain.User;
import com.training.food.foodapp.dto.LoginRequest;
import com.training.food.foodapp.dto.LoginResponse;
import com.training.food.foodapp.repo.UserRepo;
import com.training.food.foodapp.security.JwtUtil;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class UserServiceImplTest {
    @Mock
    private UserRepo userRepo;
    @Mock
    private PasswordEncoder passwordEncoder;
    @Mock
    private AuthenticationManager authenticationManager;
    @Mock
    private JwtUtil jwtUtil;
    @Mock
    private UserDetailsService userDetailsService;
    @InjectMocks
    private UserServiceImpl userService;

    private User user;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        user = new User();
        user.setId(1L);
        user.setName("testuser");
        user.setPassword("password");
        user.setRole("CUSTOMER");
    }

    @Test
    void register_Success() {
        when(userRepo.findByName("testuser")).thenReturn(Optional.empty());
        when(passwordEncoder.encode(any())).thenReturn("encoded");
        when(userRepo.save(any(User.class))).thenReturn(user);
        User registered = userService.register(user);
        assertNotNull(registered);
        verify(userRepo, times(1)).save(any(User.class));
    }

    @Test
    void register_UserAlreadyExists() {
        when(userRepo.findByName("testuser")).thenReturn(Optional.of(user));
        Exception ex = assertThrows(RuntimeException.class, () -> userService.register(user));
        assertEquals("User already exists", ex.getMessage());
    }

    @Test
    void register_MissingNameOrPassword() {
        user.setName("");
        Exception ex = assertThrows(IllegalArgumentException.class, () -> userService.register(user));
        assertEquals("name and password are required", ex.getMessage());
    }

    @Test
    void login_Success() {
        LoginRequest req = new LoginRequest();
        req.setName("testuser");
        req.setPassword("password");
        UserDetails userDetails = mock(UserDetails.class);
        when(userDetailsService.loadUserByUsername("testuser")).thenReturn(userDetails);
        when(jwtUtil.generateToken(userDetails)).thenReturn("jwt-token");
        when(userRepo.findByName("testuser")).thenReturn(Optional.of(user));
        LoginResponse resp = userService.login(req);
        assertNotNull(resp);
        assertEquals("jwt-token", resp.getToken());
    }

    @Test
    void login_MissingNameOrPassword() {
        LoginRequest req = new LoginRequest();
        req.setName("");
        req.setPassword("");
        Exception ex = assertThrows(IllegalArgumentException.class, () -> userService.login(req));
        assertEquals("name and password are required", ex.getMessage());
    }

    @Test
    void login_BadCredentials() {
        LoginRequest req = new LoginRequest();
        req.setName("testuser");
        req.setPassword("wrong");
        doThrow(new BadCredentialsException("Bad credentials")).when(authenticationManager).authenticate(any(UsernamePasswordAuthenticationToken.class));
        Exception ex = assertThrows(RuntimeException.class, () -> userService.login(req));
        assertEquals("Invalid username or password", ex.getMessage());
    }

    @Test
    void login_UserNotFound() {
        LoginRequest req = new LoginRequest();
        req.setName("nouser");
        req.setPassword("password");
        when(userRepo.findByName("nouser")).thenReturn(Optional.empty());
        UserDetails userDetails = mock(UserDetails.class);
        when(userDetailsService.loadUserByUsername("nouser")).thenReturn(userDetails);
        when(jwtUtil.generateToken(userDetails)).thenReturn("jwt-token");
        doNothing().when(authenticationManager).authenticate(any(UsernamePasswordAuthenticationToken.class));
        Exception ex = assertThrows(RuntimeException.class, () -> userService.login(req));
        assertEquals("User not found", ex.getMessage());
    }
}

