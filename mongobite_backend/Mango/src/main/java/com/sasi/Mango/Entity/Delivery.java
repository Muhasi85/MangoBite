package com.sasi.Mango.Entity;


import jakarta.persistence.*;

import java.time.LocalDate;

import com.sasi.Mango.Entity.Enum.DeliverySlot;
import com.sasi.Mango.Entity.Enum.DeliveryType;

@Entity
@Table(name = "delivery")
public class Delivery {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long deliveryId;

    @OneToOne
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;


    @Enumerated(EnumType.STRING)
    private DeliveryType deliveryType;

    //  MORNING / AFTERNOON / EVENING
    @Enumerated(EnumType.STRING)
    private DeliverySlot deliverySlot;

    private String status;

    private LocalDate expectedDeliveryDate;

    private LocalDate deliveredDate;

    private String courierName;

    private String trackingNumber;

    @Column(length = 500)
    private String deliveryAddress;

    public Delivery(){}

    public Delivery(Long deliveryId, Order order, DeliveryType deliveryType, DeliverySlot deliverySlot, String status, LocalDate expectedDeliveryDate, LocalDate deliveredDate, String courierName, String trackingNumber, String deliveryAddress) {
        this.deliveryId = deliveryId;
        this.order = order;
        this.deliveryType = deliveryType;
        this.deliverySlot = deliverySlot;
        this.status = status;
        this.expectedDeliveryDate = expectedDeliveryDate;
        this.deliveredDate = deliveredDate;
        this.courierName = courierName;
        this.trackingNumber = trackingNumber;
        this.deliveryAddress = deliveryAddress;
    }

    public Long getDeliveryId() {
        return deliveryId;
    }

    public void setDeliveryId(Long deliveryId) {
        this.deliveryId = deliveryId;
    }

    public Order getOrder() {
        return order;
    }

    public void setOrder(Order order) {
        this.order = order;
    }

    public DeliveryType getDeliveryType() {
        return deliveryType;
    }

    public void setDeliveryType(DeliveryType deliveryType) {
        this.deliveryType = deliveryType;
    }

    public DeliverySlot getDeliverySlot() {
        return deliverySlot;
    }

    public void setDeliverySlot(DeliverySlot deliverySlot) {
        this.deliverySlot = deliverySlot;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDate getExpectedDeliveryDate() {
        return expectedDeliveryDate;
    }

    public void setExpectedDeliveryDate(LocalDate expectedDeliveryDate) {
        this.expectedDeliveryDate = expectedDeliveryDate;
    }

    public LocalDate getDeliveredDate() {
        return deliveredDate;
    }

    public void setDeliveredDate(LocalDate deliveredDate) {
        this.deliveredDate = deliveredDate;
    }

    public String getCourierName() {
        return courierName;
    }

    public void setCourierName(String courierName) {
        this.courierName = courierName;
    }

    public String getTrackingNumber() {
        return trackingNumber;
    }

    public void setTrackingNumber(String trackingNumber) {
        this.trackingNumber = trackingNumber;
    }

    public String getDeliveryAddress() {
        return deliveryAddress;
    }

    public void setDeliveryAddress(String deliveryAddress) {
        this.deliveryAddress = deliveryAddress;
    }
}
