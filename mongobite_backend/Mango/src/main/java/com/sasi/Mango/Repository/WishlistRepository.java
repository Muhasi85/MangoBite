package com.sasi.Mango.Repository;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.sasi.Mango.Entity.Product;
import com.sasi.Mango.Entity.User;
import com.sasi.Mango.Entity.Wishlist;

import java.util.List;
import java.util.Optional;

@Repository
public interface WishlistRepository extends JpaRepository<Wishlist, Long> {

    // View wishlist of a user
    List<Wishlist> findByUser(User user);

    // Check if product already in wishlist
    Optional<Wishlist> findByUserAndProduct(User user, Product product);
}
