package com.training.food.foodapp.controller;

import com.training.food.foodapp.domain.Order;
import com.training.food.foodapp.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/orders")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    // GET /orders?customerId=1  → customer order history
    // GET /orders?restaurantId=1 → owner dashboard (restaurant-wise orders)
    @GetMapping
    public ResponseEntity<List<Order>> getOrders(
            @RequestParam(required = false) Long customerId,
            @RequestParam(required = false) Long restaurantId) {

        if (customerId != null) {
            return ResponseEntity.ok(orderService.getOrdersByCustomerId(customerId));
        }
        if (restaurantId != null) {
            return ResponseEntity.ok(orderService.getOrdersByRestaurantId(restaurantId));
        }

        return ResponseEntity.badRequest().build();
    }

    // POST /orders → customer places an order
    @PostMapping
    public ResponseEntity<Order> createOrder(@RequestBody Order order) {
        Order saved = orderService.createOrder(order);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // PUT /orders/{orderId} → owner updates status
    // body: {"orderStatus":"PREPARING"}
    @PutMapping("/{orderId}")
    public ResponseEntity<Order> updateOrderStatus(
            @PathVariable Long orderId,
            @RequestBody Map<String, String> body) {

        String status = body.get("orderStatus");
        Order updated = orderService.updateOrderStatus(orderId, status);
        return ResponseEntity.ok(updated);
    }
}