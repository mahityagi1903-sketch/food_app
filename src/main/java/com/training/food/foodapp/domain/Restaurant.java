package com.training.food.foodapp.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Restaurant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String location;
    private String cuisine;
    private Double rating;

    // Owner association - restaurant ka owner kaun hai
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id", nullable = false)
    @JsonIgnore // Customer ko owner ki details nahi dikhani
    private User owner;

    @JsonIgnore
    @OneToMany(mappedBy = "restaurant")
    private List<Menu> menuItems;

    @JsonIgnore
    @OneToMany(mappedBy = "restaurant")
    private List<Order> orders;
}
