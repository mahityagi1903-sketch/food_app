package com.training.food.foodapp.controller;

import com.training.food.foodapp.domain.Menu;
import com.training.food.foodapp.service.MenuItemService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/restaurants/{restaurantId}/menu-items")
@RequiredArgsConstructor
@Tag(name = "Menu Items", description = "Operations related to menu items")
public class MenuItemController {

    private final MenuItemService menuItemService;
    @PostMapping
    @Operation(summary = "Create a menu item", description = "Add a new menu item for a restaurant")
    public ResponseEntity<Menu> createMenuItem(
            @PathVariable Long restaurantId,
            @RequestBody Menu menuItem) {
        return ResponseEntity.ok(menuItemService.createMenuItem(restaurantId, menuItem));
    }

    @GetMapping
    @Operation(summary = "Get menu by restaurant", description = "Get all menu items for a restaurant")
    public ResponseEntity<List<Menu>> getMenuByRestaurant(@PathVariable Long restaurantId) {
        return ResponseEntity.ok(menuItemService.getMenuByRestaurantId(restaurantId));
    }

    @GetMapping("/{menuItemId}")
    @Operation(summary = "Get menu item by ID", description = "Fetch a menu item by its ID for a restaurant")
    public ResponseEntity<Menu> getMenuItemById(
            @PathVariable Long restaurantId,
            @PathVariable Long menuItemId) {
        // restaurantId kept for REST URL correctness
        return ResponseEntity.ok(menuItemService.getMenuItemById(menuItemId));
    }
}
