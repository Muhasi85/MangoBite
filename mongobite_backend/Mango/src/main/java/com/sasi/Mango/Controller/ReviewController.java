package com.sasi.Mango.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.sasi.Mango.Entity.Review;
import com.sasi.Mango.Service.ReviewService;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    @Autowired
    private ReviewService reviewService;

    // ADD REVIEW
    @PostMapping("/add")
    public String addReview(
            @RequestBody Long userId,
            @RequestBody Long productId,
            @RequestBody int rating,
            @RequestBody String comment) {

        reviewService.addReview(userId, productId, rating, comment);
        return "Review added successfully";
    }

    // VIEW REVIEWS FOR A PRODUCT
    @GetMapping("/product/{productId}")
    public List<Review> getProductReviews(@PathVariable Long productId) {
        return reviewService.getProductReviews(productId);
    }
}
