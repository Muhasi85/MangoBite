package com.sasi.Mango.Repository.MultiVendorRepository;



import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.sasi.Mango.Entity.MultiVendor.SellerProduct;

import java.util.List;

@Repository
public interface SellerProductRepository extends JpaRepository<SellerProduct, Long> {

    List<SellerProduct> findBySeller_SellerId(Long sellerId);

}
