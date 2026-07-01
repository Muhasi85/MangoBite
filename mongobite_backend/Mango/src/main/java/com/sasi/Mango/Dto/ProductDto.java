package com.sasi.Mango.Dto;

import java.util.List;

public class ProductDto {

    private Long productId;
    private String productName;
    private String productDescription;
    private double productPrice;
    private double discountPrice;
    private Long stockQuantity;
    private String stockStatus;
    private List<String> productImgUrl;
    private Long categoryId;
    private String categoryName;

    public ProductDto(){}

    public ProductDto(Long productId, String productName, String productDescription, double productPrice, double discountPrice, Long stockQuantity, String stockStatus, List<String> productImgUrl, Long categoryId, String categoryName) {
        this.productId = productId;
        this.productName = productName;
        this.productDescription = productDescription;
        this.productPrice = productPrice;
        this.discountPrice = discountPrice;
        this.stockQuantity = stockQuantity;
        this.stockStatus = stockStatus;
        this.productImgUrl = productImgUrl;
        this.categoryId = categoryId;
        this.categoryName = categoryName;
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

    public Long getCategoryId() {
        return categoryId;
    }

    public void setCategoryId(Long categoryId) {
        this.categoryId = categoryId;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }
}

