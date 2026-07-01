package com.sasi.Mango.Repository;
import java.util.Optional;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.sasi.Mango.Entity.Shipping;


@Repository
public interface ShippingRepository extends JpaRepository<Shipping, Long> {
    // You can add custom queries here if needed, e.g., findByStatus
	 Optional<Shipping> findByOrderOrderId(Long orderId);
	
}
