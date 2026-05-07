package com.training.food.foodapp.service;

import com.training.food.foodapp.domain.Menu;
import com.training.food.foodapp.domain.Restaurant;
import com.training.food.foodapp.repo.MenuRepo;
import com.training.food.foodapp.repo.RestaurantRepo;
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

class MenuItemServiceImplTest {
    @Mock
    private MenuRepo menuRepo;
    @Mock
    private RestaurantRepo restaurantRepo;
    @InjectMocks
    private MenuItemServiceImpl menuItemService;

    private Restaurant restaurant;
    private Menu menu;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        restaurant = new Restaurant();
        restaurant.setId(1L);
        restaurant.setName("Test Restaurant");
        menu = new Menu();
        menu.setId(1);
        menu.setItemName("Pizza");
        menu.setItemPrice(200.0);
        menu.setRestaurant(restaurant);
    }

    @Test
    void createMenuItem_Success() {
        when(restaurantRepo.findById(1L)).thenReturn(Optional.of(restaurant));
        when(menuRepo.save(any(Menu.class))).thenReturn(menu);
        Menu created = menuItemService.createMenuItem(1L, menu);
        assertNotNull(created);
        assertEquals("Pizza", created.getItemName());
        verify(menuRepo, times(1)).save(any(Menu.class));
    }

    @Test
    void createMenuItem_RestaurantNotFound() {
        when(restaurantRepo.findById(2L)).thenReturn(Optional.empty());
        Exception ex = assertThrows(RuntimeException.class, () -> menuItemService.createMenuItem(2L, menu));
        assertEquals("Restaurant not found", ex.getMessage());
    }

    @Test
    void getMenuByRestaurantId_ReturnsList() {
        when(menuRepo.findByRestaurantId(1L)).thenReturn(Collections.singletonList(menu));
        List<Menu> menus = menuItemService.getMenuByRestaurantId(1L);
        assertEquals(1, menus.size());
        assertEquals(menu, menus.get(0));
    }

    @Test
    void getMenuByRestaurantId_EmptyList() {
        when(menuRepo.findByRestaurantId(2L)).thenReturn(Collections.emptyList());
        List<Menu> menus = menuItemService.getMenuByRestaurantId(2L);
        assertTrue(menus.isEmpty());
    }

    @Test
    void getMenuItemById_Success() {
        when(menuRepo.findById(1L)).thenReturn(Optional.of(menu));
        Menu found = menuItemService.getMenuItemById(1L);
        assertNotNull(found);
        assertEquals("Pizza", found.getItemName());
    }

    @Test
    void getMenuItemById_NotFound() {
        when(menuRepo.findById(2L)).thenReturn(Optional.empty());
        Exception ex = assertThrows(RuntimeException.class, () -> menuItemService.getMenuItemById(2L));
        assertEquals("Menu item not found", ex.getMessage());
    }
}

