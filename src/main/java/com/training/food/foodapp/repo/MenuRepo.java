package com.training.food.foodapp.repo;

import com.training.food.foodapp.domain.Menu;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

public interface MenuRepo extends JpaRepository<Menu, Long> {
    List<Menu> findByRestaurantId(Long restaurantId);

    @Transactional
    @Modifying
    void deleteByRestaurantId(Long restaurantId);
}
