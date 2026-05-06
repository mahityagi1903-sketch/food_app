package com.training.food.foodapp.service;

import com.training.food.foodapp.domain.Menu;
import com.training.food.foodapp.domain.Restaurant;
import com.training.food.foodapp.repo.MenuRepo;
import com.training.food.foodapp.repo.RestaurantRepo;
import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MenuItemServiceImpl implements MenuItemService {

    private final MenuRepo menuRepo;
    private final RestaurantRepo restaurantRepo;

    @Override
    public Menu createMenuItem(Long restaurantId, Menu menu) {
        Restaurant restaurant = restaurantRepo.findById(restaurantId).orElse(null);
        if (restaurant != null) {
            menu.setRestaurant(restaurant);
            return menuRepo.save(menu);
        }
        throw new RuntimeException("Restaurant not found");
    }

    @Override
    public List<Menu> getMenuByRestaurantId(Long restaurantId) {
        return menuRepo.findByRestaurantId(restaurantId);
    }

    public Menu getMenuItemById(Long menuItemId) {
        return menuRepo.findById(menuItemId)
                .orElseThrow(() -> new RuntimeException("Menu item not found"));
    }

}

