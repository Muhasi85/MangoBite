package com.sasi.Mango.Repository;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.sasi.Mango.Entity.Product;
import com.sasi.Mango.Entity.Review;
import com.sasi.Mango.Entity.User;

import java.util.List;
import java.util.Optional;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {

    // Get all reviews for a product
    List<Review> findByProduct(Product product);

    // One user can review a product only once
    Optional<Review> findByUserAndProduct(User user, Product product);
}
