package com.sasi.Mango.Service.MultiVendorService;


import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.sasi.Mango.Entity.MultiVendor.SellerCategory;

import jakarta.servlet.http.HttpServletRequest;

import java.util.ResourceBundle;

@Service
public interface SellerCategoryService {

    ResponseEntity<?> createSellerCategory(SellerCategory sellerCategory, HttpServletRequest http);

    ResponseEntity<?> getAllCategory( HttpServletRequest http);

}
