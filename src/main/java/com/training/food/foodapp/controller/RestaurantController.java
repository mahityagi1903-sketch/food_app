package com.training.food.foodapp.controller;

import com.training.food.foodapp.domain.Restaurant;
import com.training.food.foodapp.service.RestaurantService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/restaurants")
@RequiredArgsConstructor
@Tag(name = "Restaurants", description = "Operations related to restaurants")
public class RestaurantController {

    private final RestaurantService restaurantService;

    @PostMapping
    @Operation(summary = "Add a new restaurant", description = "Create and add a new restaurant to the system")
    public Restaurant addRestaurant(
            @RequestParam Long ownerId,
            @RequestBody Restaurant restaurant
    ) {
        return restaurantService.addRestaurant(ownerId, restaurant);
    }

    @GetMapping
    @Operation(summary = "Get all restaurants", description = "Retrieve a list of all restaurants")
    public List<Restaurant> getAllRestaurants(@RequestParam(required = false) Long ownerId) {
        if (ownerId != null) {
            return restaurantService.getRestaurantsByOwner(ownerId);
        }
        return restaurantService.getAllRestaurants();
    }

    @GetMapping("/{restaurantId}")
    @Operation(summary = "Get restaurant by ID", description = "Fetch a restaurant by its ID")
    public Restaurant getRestaurantById(@PathVariable Long restaurantId) {
        return restaurantService.getRestaurantById(restaurantId);
    }


}
