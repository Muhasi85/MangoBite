package com.sasi.Mango.Controller.MultiVendorController;


import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.sasi.Mango.Entity.MultiVendor.SellerCategory;
import com.sasi.Mango.Repository.MultiVendorRepository.SellerCategoryRepository;
import com.sasi.Mango.Service.MultiVendorService.SellerCategoryService;

import java.util.List;

@RestController
@RequestMapping("/api/seller/category")
public class SellerCategoryController {

    @Autowired
    private SellerCategoryService sellerCategoryService;

    @Autowired
    private SellerCategoryRepository sellerCategoryRepository;

    @PostMapping("/create")
    public ResponseEntity<?> createSellerCategory(@RequestBody SellerCategory sellerCategory, HttpServletRequest http){
        return sellerCategoryService.createSellerCategory(sellerCategory, http);
    }

    @GetMapping("/getAll")
    public ResponseEntity<?> getAllCategory( HttpServletRequest http){
        return sellerCategoryService.getAllCategory(http);
    }


    @GetMapping("/get-all")
    public List<SellerCategory> getAll(HttpServletRequest http){
        return sellerCategoryRepository.findAll();
    }


}
