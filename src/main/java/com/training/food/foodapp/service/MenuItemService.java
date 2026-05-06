package com.training.food.foodapp.service;

import com.training.food.foodapp.domain.Menu;

import java.util.List;

public interface MenuItemService {
    Menu createMenuItem(Long restaurantId, Menu menuItem);
    List<Menu> getMenuByRestaurantId(Long restaurantId);
    Menu getMenuItemById(Long menuItemId);
}
