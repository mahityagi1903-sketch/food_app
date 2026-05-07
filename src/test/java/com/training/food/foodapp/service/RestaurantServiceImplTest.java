package com.training.food.foodapp.service;

import com.training.food.foodapp.domain.Restaurant;
import com.training.food.foodapp.domain.User;
import com.training.food.foodapp.repo.MenuRepo;
import com.training.food.foodapp.repo.RestaurantRepo;
import com.training.food.foodapp.repo.UserRepo;
import jakarta.persistence.EntityNotFoundException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class RestaurantServiceImplTest {
    @Mock
    private RestaurantRepo restaurantRepo;
    @Mock
    private UserRepo userRepo;
    @Mock
    private MenuRepo menuRepo;
    @InjectMocks
    private RestaurantServiceImpl restaurantService;

    private User owner;
    private Restaurant restaurant;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        owner = new User();
        owner.setId(1L);
        owner.setName("Owner");
        owner.setRole("OWNER");
        restaurant = new Restaurant();
        restaurant.setId(1L);
        restaurant.setName("Test Restaurant");
        restaurant.setOwner(owner);
    }

    @Test
    void getAllRestaurants_ReturnsList() {
        when(restaurantRepo.findAll()).thenReturn(Collections.singletonList(restaurant));
        List<Restaurant> restaurants = restaurantService.getAllRestaurants();
        assertEquals(1, restaurants.size());
        assertEquals(restaurant, restaurants.get(0));
    }

    @Test
    void addRestaurant_Success() {
        when(userRepo.findById(1L)).thenReturn(Optional.of(owner));
        when(restaurantRepo.save(any(Restaurant.class))).thenReturn(restaurant);
        Restaurant added = restaurantService.addRestaurant(1L, restaurant);
        assertNotNull(added);
        assertEquals(owner, added.getOwner());
        verify(restaurantRepo, times(1)).save(any(Restaurant.class));
    }

    @Test
    void addRestaurant_UserNotFound() {
        when(userRepo.findById(2L)).thenReturn(Optional.empty());
        Exception ex = assertThrows(EntityNotFoundException.class, () -> restaurantService.addRestaurant(2L, restaurant));
        assertTrue(ex.getMessage().contains("User not found: 2"));
    }

    @Test
    void addRestaurant_UserNotOwner() {
        owner.setRole("CUSTOMER");
        when(userRepo.findById(1L)).thenReturn(Optional.of(owner));
        Exception ex = assertThrows(IllegalArgumentException.class, () -> restaurantService.addRestaurant(1L, restaurant));
        assertEquals("Only OWNER can create restaurant", ex.getMessage());
    }

    @Test
    void getRestaurantById_Success() {
        when(restaurantRepo.findById(1L)).thenReturn(Optional.of(restaurant));
        Restaurant found = restaurantService.getRestaurantById(1L);
        assertNotNull(found);
        assertEquals(restaurant, found);
    }

    @Test
    void getRestaurantById_NotFound() {
        when(restaurantRepo.findById(2L)).thenReturn(Optional.empty());
        assertThrows(Exception.class, () -> restaurantService.getRestaurantById(2L));
    }

    @Test
    void getRestaurantsByOwner_Success() {
        when(userRepo.findById(1L)).thenReturn(Optional.of(owner));
        when(restaurantRepo.findByOwnerId(1L)).thenReturn(Arrays.asList(restaurant));
        List<Restaurant> restaurants = restaurantService.getRestaurantsByOwner(1L);
        assertEquals(1, restaurants.size());
    }

    @Test
    void getRestaurantsByOwner_UserNotFound() {
        when(userRepo.findById(2L)).thenReturn(Optional.empty());
        Exception ex = assertThrows(EntityNotFoundException.class, () -> restaurantService.getRestaurantsByOwner(2L));
        assertTrue(ex.getMessage().contains("User not found: 2"));
    }

    @Test
    void getRestaurantsByOwner_UserNotOwner() {
        owner.setRole("CUSTOMER");
        when(userRepo.findById(1L)).thenReturn(Optional.of(owner));
        Exception ex = assertThrows(IllegalArgumentException.class, () -> restaurantService.getRestaurantsByOwner(1L));
        assertEquals("Only OWNER can view their restaurants", ex.getMessage());
    }
}

