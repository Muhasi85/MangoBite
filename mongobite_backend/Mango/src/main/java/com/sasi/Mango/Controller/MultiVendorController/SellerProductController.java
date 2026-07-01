package com.sasi.Mango.Controller.MultiVendorController;


import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.sasi.Mango.Entity.MultiVendor.SellerProduct;
import com.sasi.Mango.Repository.MultiVendorRepository.SellerProductRepository;
import com.sasi.Mango.Service.MultiVendorService.SellerProductService;

import java.util.List;

@RestController
@RequestMapping("/api/seller/product")
public class SellerProductController {

    @Autowired
    private SellerProductService sellerProductService;

    @Autowired
    private SellerProductRepository sellerProductRepository;

    @PostMapping("/create/{categoryId}")
    public ResponseEntity<?> createSellerProduct(@RequestBody SellerProduct product, @PathVariable Long categoryId, HttpServletRequest http){
        return sellerProductService.createSellerProduct(product,categoryId, http);
    }

    @GetMapping("/getAll")
    public List<SellerProduct> getProducts(HttpServletRequest http){
        return sellerProductService.getProducts(http);
    }

    @GetMapping("/get-all")
    public List<SellerProduct> getAllProducts(){
        return sellerProductRepository.findAll();
    }


}
