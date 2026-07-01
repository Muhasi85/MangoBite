package com.sasi.Mango.Service.MultiVendorService;


import io.jsonwebtoken.Claims;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.sasi.Mango.Config.JwtProvider;
import com.sasi.Mango.Entity.Enum.Role;
import com.sasi.Mango.Entity.Enum.SellerStatus;
import com.sasi.Mango.Entity.MultiVendor.Seller;
import com.sasi.Mango.Entity.MultiVendor.SellerCategory;
import com.sasi.Mango.Entity.MultiVendor.SellerProduct;
import com.sasi.Mango.Repository.MultiVendorRepository.SellerCategoryRepository;
import com.sasi.Mango.Repository.MultiVendorRepository.SellerProductRepository;
import com.sasi.Mango.Repository.MultiVendorRepository.SellerRepository;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class SellerProductServiceImpl implements SellerProductService {

    @Autowired
    private JwtProvider jwtProvider;

    @Autowired
    private SellerRepository sellerRepository;

    @Autowired
    private SellerCategoryRepository sellerCategoryRepository;

    @Autowired
    private SellerProductRepository sellerProductRepository;

    @Override
    public ResponseEntity<?> createSellerProduct(SellerProduct product, Long categoryId, HttpServletRequest http) {
       try{

               String token = null;
               if (token == null) {
                   if (http.getCookies() != null) {
                       for (Cookie cookie : http.getCookies()) {
                           if (cookie.getName().equals("access_token")) {
                               token = cookie.getValue();
                               System.out.println(token);
                           }
                       }
                   }
               }
               if (token == null) {
                   throw new RuntimeException("You are not Authenticated ...");
               }

               Claims payload = jwtProvider.getPayLoad(token);
               String email = payload.getSubject();
               System.out.println(email);

               Seller loginSeller = sellerRepository.findByEmailAndSellerStatus(email,  SellerStatus.Approved).orElseThrow(
                       () -> new RuntimeException("Seller Account is not found ...!")
               );

               if(loginSeller.getUserRole() != Role.Seller ){
                   throw new RuntimeException(" you do not have access to view this page ");
               }

               SellerCategory selectedCategory = sellerCategoryRepository.findById(categoryId).orElseThrow(
                       () -> new RuntimeException(" selected category is not found ...!")
               );

               SellerProduct sellerProduct = new SellerProduct();
               sellerProduct.setProductName(product.getProductName());
               sellerProduct.setProductDescription(product.getProductDescription());
               sellerProduct.setProductPrice(product.getProductPrice());
               sellerProduct.setDiscountPrice(product.getDiscountPrice());
               sellerProduct.setStockQuantity(product.getStockQuantity());
               sellerProduct.setStockStatus(product.getStockStatus());

               if(product.getProductImgUrl() == null){
                   sellerProduct.setProductImgUrl(
                           Arrays.asList("https://cdn-icons-png.freepik.com/256/11680/11680860.png?semt=ais_white_label")
                   );}
               sellerProduct.setProductImgUrl(product.getProductImgUrl());
               sellerProduct.setSellerCategory(selectedCategory);
               sellerProduct.setSeller(loginSeller);
               sellerProduct.setCreatedAt(LocalDateTime.now().withNano(0));
               sellerProduct.setUpdatedAt(LocalDateTime.now().withNano(0));
               SellerProduct createdSellerProduct = sellerProductRepository.save(sellerProduct);

               Map<String, Object> response = new HashMap<>();
               response.put("message ", " Product created successfully ...! ");
               response.put("success", true);

           return ResponseEntity.ok(response);
       } catch (RuntimeException e) {
           throw new RuntimeException(e);
       }
    }

    @Override
    public List<SellerProduct> getProducts(HttpServletRequest http) {

        try{

            String token = null;
            if (token == null) {
                if (http.getCookies() != null) {
                    for (Cookie cookie : http.getCookies()) {
                        if (cookie.getName().equals("access_token")) {
                            token = cookie.getValue();
                            System.out.println(token);
                        }
                    }
                }
            }
            if (token == null) {
                throw new RuntimeException("You are not Authenticated ...");
            }

            Claims payload = jwtProvider.getPayLoad(token);
            String email = payload.getSubject();
            System.out.println(email);

            Seller loginSeller = sellerRepository.findByEmailAndSellerStatus(email,  SellerStatus.Approved).orElseThrow(
                    () -> new RuntimeException("Seller Account is not found ...!")
            );

            if(loginSeller.getUserRole() != Role.Seller ){
                throw new RuntimeException(" you do not have access to view this page ");
            }

            List<SellerProduct> sellerProduct = sellerProductRepository.findBySeller_SellerId(loginSeller.getSellerId());

            if (sellerProduct.isEmpty()) {
                throw new RuntimeException("No products found for this seller");
            }
           return sellerProduct;

        } catch (RuntimeException e) {
            throw new RuntimeException(e);
        }



    }


}
