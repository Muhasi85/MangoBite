package com.sasi.Mango.Entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "payments")
public class Payment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long paymentId;

    @ManyToOne(fetch = FetchType.LAZY )
    @JoinColumn(name = "user_id", nullable = false)
    private User userId;

    private String userName;
    private String transactionId;
    private Double paymentAmount;
    private String paymentType;
    private String paymentStatus;
    private String orderId;
    private String orderStatus;
    private LocalDateTime transactionDate;
    private String paymentDescription;

    public Payment(){}

    public Payment(Long paymentId, User userId, String userName, String transactionId, Double paymentAmount, String paymentType, String paymentStatus, String orderId, String orderStatus, LocalDateTime transactionDate, String paymentDescription) {
        this.paymentId = paymentId;
        this.userId = userId;
        this.userName = userName;
        this.transactionId = transactionId;
        this.paymentAmount = paymentAmount;
        this.paymentType = paymentType;
        this.paymentStatus = paymentStatus;
        this.orderId = orderId;
        this.orderStatus = orderStatus;
        this.transactionDate = transactionDate;
        this.paymentDescription = paymentDescription;
    }

    public Long getPaymentId() {
        return paymentId;
    }

    public void setPaymentId(Long paymentId) {
        this.paymentId = paymentId;
    }

    public User getUserId() {
        return userId;
    }

    public void setUserId(User userId) {
        this.userId = userId;
    }

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public String getTransactionId() {
        return transactionId;
    }

    public void setTransactionId(String transactionId) {
        this.transactionId = transactionId;
    }

    public Double getPaymentAmount() {
        return paymentAmount;
    }

    public void setPaymentAmount(Double paymentAmount) {
        this.paymentAmount = paymentAmount;
    }

    public String getPaymentType() {
        return paymentType;
    }

    public void setPaymentType(String paymentType) {
        this.paymentType = paymentType;
    }

    public String getPaymentStatus() {
        return paymentStatus;
    }

    public void setPaymentStatus(String paymentStatus) {
        this.paymentStatus = paymentStatus;
    }

    public String getOrderId() {
        return orderId;
    }

    public void setOrderId(String orderId) {
        this.orderId = orderId;
    }

    public String getOrderStatus() {
        return orderStatus;
    }

    public void setOrderStatus(String orderStatus) {
        this.orderStatus = orderStatus;
    }

    public LocalDateTime getTransactionDate() {
        return transactionDate;
    }

    public void setTransactionDate(LocalDateTime transactionDate) {
        this.transactionDate = transactionDate;
    }

    public String getPaymentDescription() {
        return paymentDescription;
    }

    public void setPaymentDescription(String paymentDescription) {
        this.paymentDescription = paymentDescription;
    }
}
