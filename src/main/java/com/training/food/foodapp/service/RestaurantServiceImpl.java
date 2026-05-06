package com.training.food.foodapp.service;

import com.training.food.foodapp.domain.Restaurant;
import com.training.food.foodapp.domain.User;
import com.training.food.foodapp.repo.MenuRepo;
import com.training.food.foodapp.repo.RestaurantRepo;
import com.training.food.foodapp.repo.UserRepo;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RestaurantServiceImpl implements RestaurantService {

    private final RestaurantRepo restaurantRepo;
    private final UserRepo userRepo;
    private final MenuRepo menuRepo;

    @Override
    public List<Restaurant> getAllRestaurants() {
        return restaurantRepo.findAll();
    }

    @Override
    public Restaurant addRestaurant(Long ownerId, Restaurant restaurant) {
        User owner = userRepo.findById(ownerId)
                .orElseThrow(() -> new EntityNotFoundException("User not found: " + ownerId));

        if (owner.getRole() == null || !owner.getRole().equalsIgnoreCase("owner")) {
            throw new IllegalArgumentException("Only OWNER can create restaurant");
        }

        restaurant.setId(null);
        restaurant.setOwner(owner);

        return restaurantRepo.save(restaurant);
    }

    @Override
    public Restaurant getRestaurantById(Long restaurantId) {
        return restaurantRepo.findById(restaurantId).orElseThrow();
    }

    @Override
    public List<Restaurant> getRestaurantsByOwner(Long ownerId) {
        User owner = userRepo.findById(ownerId)
                .orElseThrow(() -> new EntityNotFoundException("User not found: " + ownerId));

        if (owner.getRole() == null || !owner.getRole().equalsIgnoreCase("owner")) {
            throw new IllegalArgumentException("Only OWNER can view their restaurants");
        }

        return restaurantRepo.findByOwnerId(ownerId);
    }


}
