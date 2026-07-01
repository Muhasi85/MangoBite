package com.sasi.Mango.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.sasi.Mango.Entity.Wishlist;
import com.sasi.Mango.Service.WishlistService;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    @Autowired
    private WishlistService wishlistService;

    @PostMapping("/add")
    public String addToWishlist(
            @RequestParam Long userId,
            @RequestParam Long productId) {

        wishlistService.addToWishlist(userId, productId);
        return "Product added to wishlist";
    }

    @GetMapping("/{userId}")
    public List<Wishlist> viewWishlist(@PathVariable Long userId) {
        return wishlistService.getWishlist(userId);
    }

    // REMOVE FROM WISHLIST
    @DeleteMapping("/remove/{wishlistId}")
    public String removeFromWishlist(@PathVariable Long wishlistId) {
        wishlistService.removeFromWishlist(wishlistId);
        return "Product removed from wishlist";
    }
}
