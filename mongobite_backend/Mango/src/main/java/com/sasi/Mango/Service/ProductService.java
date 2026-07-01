package com.sasi.Mango.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.sasi.Mango.Dto.ProductDto;
import com.sasi.Mango.Entity.Category;
import com.sasi.Mango.Entity.Product;
import com.sasi.Mango.Repository.CategoryRepository;
import com.sasi.Mango.Repository.ProductRepository;
import com.twilio.rest.api.v2010.account.Message;

import java.util.Arrays;
import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    private String fromNumber = "+15084018120";

    public ResponseEntity<?> addProduct(ProductDto product, Long categoryId) {
        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        Product newProduct = new Product();
        newProduct.setName(product.getProductName());
        newProduct.setDescription(product.getProductDescription());
        newProduct.setPrice(product.getProductPrice());
        newProduct.setDiscountPrice(product.getDiscountPrice());
        newProduct.setStockQuantity(product.getStockQuantity());
        newProduct.setStockStatus(product.getStockStatus());
        newProduct.setCategory(category);
        if(product.getProductImgUrl() == null){
            newProduct.setProductImgUrl(
                    Arrays.asList("https://cdn-icons-png.freepik.com/256/11680/11680860.png?semt=ais_white_label")
            );}
        newProduct.setProductImgUrl(product.getProductImgUrl());
        Product savedProduct = productRepository.save(newProduct);

        ProductDto productResponse = new ProductDto();
        productResponse.setProductId(savedProduct.getProductId());
        productResponse.setProductName(savedProduct.getName());
        productResponse.setProductDescription(savedProduct.getDescription());
        productResponse.setProductPrice(savedProduct.getPrice());
        productResponse.setDiscountPrice(savedProduct.getDiscountPrice());
        productResponse.setStockQuantity(savedProduct.getStockQuantity());
        productResponse.setStockStatus(savedProduct.getStockStatus());
        productResponse.setCategoryId(category.getCategoryId());
        productResponse.setCategoryName(category.getCategoryName());
        productResponse.setProductImgUrl(savedProduct.getProductImgUrl());

         return ResponseEntity.ok(productResponse);
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with ID: " + id));
    }

    // 4️⃣ Update product details (NOT category)
    public Product updateProduct(Long id, Product product) {
        Product existing = getProductById(id);

        existing.setName(product.getName());
        existing.setDescription(product.getDescription());
        existing.setPrice(product.getPrice());

        return productRepository.save(existing);
    }

    // 6️⃣ Delete product
    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }
//
//    // Calling the OTP function
//    public void sendOtp(String toPhone, String otp) {
//
//        Message.creator(
//                new PhoneNumber(toPhone),
//                new PhoneNumber(fromNumber),
//                "Your OTP is: " + otp + ". Valid for 5 minutes."
//        ).create();
//    }

}
