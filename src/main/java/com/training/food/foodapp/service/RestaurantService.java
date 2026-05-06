package com.training.food.foodapp.service;

import com.training.food.foodapp.domain.Restaurant;

import java.util.List;

public interface RestaurantService {

    List<Restaurant> getAllRestaurants();

    Restaurant addRestaurant(Long ownerId, Restaurant restaurant);

    Restaurant getRestaurantById(Long restaurantId);

    List<Restaurant> getRestaurantsByOwner(Long ownerId);


}