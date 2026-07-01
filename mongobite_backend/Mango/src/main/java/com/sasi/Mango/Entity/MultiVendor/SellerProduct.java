package com.sasi.Mango.Entity.MultiVendor;


import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.List;

@Entity
public class SellerProduct {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long productId;

    private String productName;
    private String productDescription;
    private double productPrice;
    private double discountPrice;
    private Long stockQuantity;
    private String stockStatus;
    private List<String> productImgUrl;

    private int soldCount;

    @ManyToOne
    @JoinColumn(name = "category_id")
    private SellerCategory sellerCategory;

    @ManyToOne
    @JoinColumn(name = "seller_id")
    private Seller seller;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public SellerProduct(){}

    public SellerProduct(Long productId, String productName, String productDescription, double productPrice, double discountPrice, Long stockQuantity, String stockStatus, List<String> productImgUrl, int soldCount, SellerCategory sellerCategory, Seller seller, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.productId = productId;
        this.productName = productName;
        this.productDescription = productDescription;
        this.productPrice = productPrice;
        this.discountPrice = discountPrice;
        this.stockQuantity = stockQuantity;
        this.stockStatus = stockStatus;
        this.productImgUrl = productImgUrl;
        this.soldCount = soldCount;
        this.sellerCategory = sellerCategory;
        this.seller = seller;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getProductId() {
        return productId;
    }

    public void setProductId(Long productId) {
        this.productId = productId;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public String getProductDescription() {
        return productDescription;
    }

    public void setProductDescription(String productDescription) {
        this.productDescription = productDescription;
    }

    public double getProductPrice() {
        return productPrice;
    }

    public void setProductPrice(double productPrice) {
        this.productPrice = productPrice;
    }

    public double getDiscountPrice() {
        return discountPrice;
    }

    public void setDiscountPrice(double discountPrice) {
        this.discountPrice = discountPrice;
    }

    public Long getStockQuantity() {
        return stockQuantity;
    }

    public void setStockQuantity(Long stockQuantity) {
        this.stockQuantity = stockQuantity;
    }

    public String getStockStatus() {
        return stockStatus;
    }

    public void setStockStatus(String stockStatus) {
        this.stockStatus = stockStatus;
    }

    public List<String> getProductImgUrl() {
        return productImgUrl;
    }

    public void setProductImgUrl(List<String> productImgUrl) {
        this.productImgUrl = productImgUrl;
    }

    public int getSoldCount() {
        return soldCount;
    }

    public void setSoldCount(int soldCount) {
        this.soldCount = soldCount;
    }

    public SellerCategory getSellerCategory() {
        return sellerCategory;
    }

    public void setSellerCategory(SellerCategory sellerCategory) {
        this.sellerCategory = sellerCategory;
    }

    public Seller getSeller() {
        return seller;
    }

    public void setSeller(Seller seller) {
        this.seller = seller;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
