package com.training.food.foodapp.service;

import com.training.food.foodapp.domain.User;
import com.training.food.foodapp.dto.LoginRequest;
import com.training.food.foodapp.dto.LoginResponse;

public interface UserService {
    User register(User user);

    LoginResponse login(LoginRequest loginRequest);
}
