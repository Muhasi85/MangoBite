package com.sasi.Mango.Service.MultiVendorService;


import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import com.sasi.Mango.Entity.MultiVendor.SellerProduct;

import java.util.List;

@Service
public interface SellerProductService {

    ResponseEntity<?> createSellerProduct(SellerProduct product, Long categoryId, HttpServletRequest http);

    List<SellerProduct> getProducts(HttpServletRequest http);

}
