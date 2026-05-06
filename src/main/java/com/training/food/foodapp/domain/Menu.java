package com.training.food.foodapp.domain;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "menu_item")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Menu {

        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        @Column(name = "id")
        private Integer id;

        @Column(name = "item_name")
        private String itemName;

        @Column(name = "item_price")
        private Double itemPrice;

        @Column(name = "item_description")
        private String itemDescription;

        @Column(name = "is_special")
        private Boolean isSpecial;

        @ManyToOne
        @JoinColumn(name = "restaurant_id")
        private Restaurant restaurant;
}
