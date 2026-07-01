package com.sasi.Mango.Service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.sasi.Mango.Entity.Product;
import com.sasi.Mango.Entity.User;
import com.sasi.Mango.Entity.Wishlist;
import com.sasi.Mango.Repository.ProductRepository;
import com.sasi.Mango.Repository.UserRepository;
import com.sasi.Mango.Repository.WishlistRepository;

import java.util.List;

@Service
public class WishlistService {

    @Autowired
    private WishlistRepository wishlistRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    // ✅ Already existing
    public void addToWishlist(Long userId, Long productId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        if (wishlistRepository.findByUserAndProduct(user, product).isPresent()) {
            return;
        }

        Wishlist wishlist = new Wishlist();
        wishlist.setUser(user);
        wishlist.setProduct(product);

        wishlistRepository.save(wishlist);
    }

    // ✅ 1️⃣ VIEW WISHLIST
    public List<Wishlist> getWishlist(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return wishlistRepository.findByUser(user);
    }

    // ✅ 2️⃣ REMOVE FROM WISHLIST
    public void removeFromWishlist(Long wishlistId) {
        wishlistRepository.deleteById(wishlistId);
    }
}
