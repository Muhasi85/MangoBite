package com.sasi.Mango.Service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.sasi.Mango.Entity.Delivery;
import com.sasi.Mango.Entity.Order;
import com.sasi.Mango.Repository.DeliveryRepository;
import com.sasi.Mango.Repository.OrderRepository;

import java.time.LocalDate;
import java.util.Optional;

@Service
public class DeliveryService {

    @Autowired
    private DeliveryRepository deliveryRepository;

    @Autowired
    private OrderRepository orderRepository;

    // =====================================================
    // 1️⃣ CREATE DELIVERY (CALLED AFTER CHECKOUT)
    // =====================================================
    public Delivery createDelivery(
            Long orderId,
            String deliveryType,
            String deliverySlot,
            String deliveryAddress,
            LocalDate expectedDeliveryDate) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        Delivery delivery = new Delivery();
        delivery.setOrder(order);
        delivery.setDeliveryAddress(deliveryAddress);
        delivery.setExpectedDeliveryDate(expectedDeliveryDate);

        // Default values
        delivery.setStatus("PENDING");
        delivery.setCourierName(null);
        delivery.setTrackingNumber(null);

        deliveryRepository.save(delivery);
        return delivery;
    }

    // =====================================================
    // 2️⃣ ASSIGN COURIER & TRACKING (ADMIN)
    // =====================================================
    public Delivery assignCourier(
            Long deliveryId,
            String courierName,
            String trackingNumber) {

        Delivery delivery = deliveryRepository.findById(deliveryId)
                .orElseThrow(() -> new RuntimeException("Delivery not found"));

        delivery.setCourierName(courierName);
        delivery.setTrackingNumber(trackingNumber);
        delivery.setStatus("SHIPPED");

        return deliveryRepository.save(delivery);
    }

    // =====================================================
    // 3️⃣ UPDATE DELIVERY STATUS
    // =====================================================
    public Delivery updateDeliveryStatus(Long deliveryId, String status) {

        Delivery delivery = deliveryRepository.findById(deliveryId)
                .orElseThrow(() -> new RuntimeException("Delivery not found"));

        delivery.setStatus(status);

        if ("DELIVERED".equalsIgnoreCase(status)) {
            delivery.setDeliveredDate(LocalDate.now());
        }

        return deliveryRepository.save(delivery);
    }

    // =====================================================
    // 4️⃣ TRACK DELIVERY BY TRACKING NUMBER
    // =====================================================
    public Optional<Delivery> trackDelivery(String trackingNumber) {
        return deliveryRepository.findByTrackingNumber(trackingNumber);
    }
}
