package com.sasi.Mango.Service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.sasi.Mango.Entity.Product;
import com.sasi.Mango.Entity.Review;
import com.sasi.Mango.Entity.User;
import com.sasi.Mango.Repository.ProductRepository;
import com.sasi.Mango.Repository.ReviewRepository;
import com.sasi.Mango.Repository.UserRepository;

import java.util.List;

@Service
public class ReviewService {

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    // Add review
    public void addReview(Long userId, Long productId, int rating, String comment) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        // Proper duplicate check
        if (reviewRepository.findByUserAndProduct(user, product).isPresent()) {
            throw new RuntimeException("Already reviewed");
        }

        Review review = new Review();
        review.setUser(user);
        review.setProduct(product);
        review.setRating(rating);
        review.setComment(comment);

        reviewRepository.save(review);
    }

    // Get all reviews for a product
    public List<Review> getProductReviews(Long productId) {

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        return reviewRepository.findByProduct(product);
    }
}
