package com.sasi.Mango.Repository;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.sasi.Mango.Entity.Delivery;

import java.util.Optional;
import java.util.List;

@Repository
public interface DeliveryRepository extends JpaRepository<Delivery, Long> {

    // 🔍 Track delivery using tracking number
    Optional<Delivery> findByTrackingNumber(String trackingNumber);

    // 📦 Get all deliveries by status (PENDING, SHIPPED, DELIVERED)
    List<Delivery> findByStatus(String status);

    // 🚛 Get deliveries by courier name
    List<Delivery> findByCourierName(String courierName);
}
