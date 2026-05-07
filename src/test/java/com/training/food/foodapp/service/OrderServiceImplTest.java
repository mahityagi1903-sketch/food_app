package com.training.food.foodapp.service;

import com.training.food.foodapp.domain.Order;
import com.training.food.foodapp.domain.Restaurant;
import com.training.food.foodapp.domain.User;
import com.training.food.foodapp.repo.OrderRepo;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class OrderServiceImplTest {
    @Mock
    private OrderRepo orderRepo;

    @InjectMocks
    private OrderServiceImpl orderService;

    private User customer;
    private Restaurant restaurant;
    private Order order;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        customer = new User();
        customer.setId(1L);
        customer.setName("Test Customer");
        customer.setPassword("pass");
        customer.setRole("CUSTOMER");
        restaurant = new Restaurant();
        restaurant.setId(1L);
        restaurant.setName("Test Restaurant");
        order = new Order();
        order.setId(1L);
        order.setOrderNumber("ORD123");
        order.setOrderAmount(100.0);
        order.setOrderStatus("CREATED");
        order.setOrderDate(LocalDateTime.now());
        order.setCustomer(customer);
        order.setRestaurant(restaurant);
    }

    @Test
    void createOrder_Success() {
        when(orderRepo.save(any(Order.class))).thenReturn(order);
        Order created = orderService.createOrder(order);
        assertNotNull(created);
        assertEquals("CREATED", created.getOrderStatus());
        verify(orderRepo, times(1)).save(any(Order.class));
    }

    @Test
    void createOrder_MissingCustomer_ThrowsException() {
        order.setCustomer(null);
        Exception ex = assertThrows(IllegalArgumentException.class, () -> orderService.createOrder(order));
        assertEquals("customer.id is required to place an order", ex.getMessage());
    }

    @Test
    void createOrder_MissingRestaurant_ThrowsException() {
        order.setRestaurant(null);
        Exception ex = assertThrows(IllegalArgumentException.class, () -> orderService.createOrder(order));
        assertEquals("restaurant.id is required to place an order", ex.getMessage());
    }

    @Test
    void getOrdersByCustomerId_ReturnsList() {
        when(orderRepo.findByCustomer_Id(1L)).thenReturn(Collections.singletonList(order));
        List<Order> orders = orderService.getOrdersByCustomerId(1L);
        assertEquals(1, orders.size());
        assertEquals(order, orders.get(0));
    }

    @Test
    void getOrdersByCustomerId_EmptyList() {
        when(orderRepo.findByCustomer_Id(2L)).thenReturn(Collections.emptyList());
        List<Order> orders = orderService.getOrdersByCustomerId(2L);
        assertTrue(orders.isEmpty());
    }

    @Test
    void getOrdersByRestaurantId_ReturnsList() {
        when(orderRepo.findByRestaurantId(1L)).thenReturn(Arrays.asList(order));
        List<Order> orders = orderService.getOrdersByRestaurantId(1L);
        assertEquals(1, orders.size());
    }

    @Test
    void updateOrderStatus_Success() {
        when(orderRepo.findById(1L)).thenReturn(Optional.of(order));
        when(orderRepo.save(any(Order.class))).thenReturn(order);
        Order updated = orderService.updateOrderStatus(1L, "DELIVERED");
        assertEquals("DELIVERED", updated.getOrderStatus());
        verify(orderRepo, times(1)).save(any(Order.class));
    }

    @Test
    void updateOrderStatus_OrderNotFound() {
        when(orderRepo.findById(2L)).thenReturn(Optional.empty());
        Exception ex = assertThrows(RuntimeException.class, () -> orderService.updateOrderStatus(2L, "DELIVERED"));
        assertTrue(ex.getMessage().contains("Order not found with id: 2"));
    }

    @Test
    void updateOrderStatus_BlankStatus_ThrowsException() {
        Exception ex = assertThrows(IllegalArgumentException.class, () -> orderService.updateOrderStatus(1L, " "));
        assertEquals("orderStatus is required", ex.getMessage());
    }
}

