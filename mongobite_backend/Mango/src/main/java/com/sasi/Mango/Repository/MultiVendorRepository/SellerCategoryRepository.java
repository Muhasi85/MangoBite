package com.sasi.Mango.Repository.MultiVendorRepository;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.sasi.Mango.Entity.MultiVendor.Seller;
import com.sasi.Mango.Entity.MultiVendor.SellerCategory;

import java.util.List;

@Repository
public interface SellerCategoryRepository extends JpaRepository<SellerCategory, Long> {

    List<SellerCategory> findBySeller(Seller seller);

}
