package com.sasi.Mango.Repository.MultiVendorRepository;



import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.sasi.Mango.Entity.Enum.SellerStatus;
import com.sasi.Mango.Entity.MultiVendor.Seller;

import java.util.Optional;

@Repository
public interface SellerRepository extends JpaRepository<Seller, Long> {

    Long countBySellerStatus(SellerStatus status);

    Optional<Seller> findByResetToken(String token);

    Optional<Seller> findByEmailAndSellerStatus(String email, SellerStatus status);

}
