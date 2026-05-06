package com.training.food.foodapp.service;

import com.training.food.foodapp.domain.Order;
import com.training.food.foodapp.repo.OrderRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderRepo orderRepo;

    @Override
    public Order createOrder(Order order) {
        // Basic defaults
        if (order.getOrderStatus() == null || order.getOrderStatus().isBlank()) {
            order.setOrderStatus("CREATED");
        }
        if (order.getOrderDate() == null) {
            order.setOrderDate(LocalDateTime.now());
        }
        if (order.getOrderNumber() == null || order.getOrderNumber().isBlank()) {
            order.setOrderNumber("ORD" + System.currentTimeMillis());
        }

        // Minimal validation to avoid saving incomplete FK data
        if (order.getCustomer() == null || order.getCustomer().getId() == null) {
            throw new IllegalArgumentException("customer.id is required to place an order");
        }
        if (order.getRestaurant() == null || order.getRestaurant().getId() == null) {
            throw new IllegalArgumentException("restaurant.id is required to place an order");
        }

        return orderRepo.save(order);
    }

    @Override
    public List<Order> getOrdersByCustomerId(Long customerId) {
        return orderRepo.findByCustomer_Id(customerId);
    }

    @Override
    public List<Order> getOrdersByRestaurantId(Long restaurantId) {
        return orderRepo.findByRestaurantId(restaurantId);
    }

    @Override
    public Order updateOrderStatus(Long orderId, String status) {
        if (status == null || status.isBlank()) {
            throw new IllegalArgumentException("orderStatus is required");
        }

        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + orderId));

        order.setOrderStatus(status);
        return orderRepo.save(order);
    }
}