package com.training.food.foodapp.service;

import com.training.food.foodapp.domain.Order;

import java.util.List;

public interface OrderService {
    Order createOrder(Order order);

    List<Order> getOrdersByCustomerId(Long customerId);

    List<Order> getOrdersByRestaurantId(Long restaurantId);

    Order updateOrderStatus(Long orderId, String status);
}