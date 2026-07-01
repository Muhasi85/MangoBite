package com.sasi.Mango.Entity;

import jakarta.persistence.*;

@Entity
@Table(name = "wishlist")
public class Wishlist {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Many wishlist items per user
    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    // Product saved
    @ManyToOne
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    // getters & setters
    public Long getId() {
        return id;
    }

    public User getUser() {
        return user;
    }

    public Product getProduct() {
        return product;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public void setProduct(Product product) {
        this.product = product;
    }
}
