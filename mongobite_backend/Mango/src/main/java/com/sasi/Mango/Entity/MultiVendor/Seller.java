package com.sasi.Mango.Entity.MultiVendor;


import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import com.sasi.Mango.Entity.Enum.Role;
import com.sasi.Mango.Entity.Enum.SellerStatus;
import com.sasi.Mango.Entity.Enum.ShippingPreference;
import com.sasi.Mango.Entity.Enum.StoreCategory;

import java.time.LocalDateTime;

@Entity
public class Seller {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long sellerId;

    private String fullName;
    private String email;
    private String mobileNumber;
    private String password;

    private String storeName;

    @Enumerated(EnumType.STRING)
    private StoreCategory storeCategory;
    private String pickupAddress;

    @Enumerated(EnumType.STRING)
    private ShippingPreference shippingPreference;
    private Boolean hasGst = false;

    private String gstNumber;
    private String panNumber;
    private String taxDocument;

    private String bankName;
    private String accountNumber;
    private String ifscCode;

    @Enumerated(EnumType.STRING)
    private SellerStatus sellerStatus;

    @Enumerated(EnumType.STRING)
    private Role userRole;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @Column(name = "reset_token")
    private String resetToken;

    @Column(name = "token_expiry")
    private LocalDateTime tokenExpiry;

    public Seller(){}

    public Seller(Long sellerId, String fullName, String email, String mobileNumber, String password, String storeName, StoreCategory storeCategory, String pickupAddress, ShippingPreference shippingPreference, Boolean hasGst, String gstNumber, String panNumber, String taxDocument, String bankName, String accountNumber, String ifscCode, SellerStatus sellerStatus, Role userRole, LocalDateTime createdAt, LocalDateTime updatedAt, String resetToken, LocalDateTime tokenExpiry) {
        this.sellerId = sellerId;
        this.fullName = fullName;
        this.email = email;
        this.mobileNumber = mobileNumber;
        this.password = password;
        this.storeName = storeName;
        this.storeCategory = storeCategory;
        this.pickupAddress = pickupAddress;
        this.shippingPreference = shippingPreference;
        this.hasGst = hasGst;
        this.gstNumber = gstNumber;
        this.panNumber = panNumber;
        this.taxDocument = taxDocument;
        this.bankName = bankName;
        this.accountNumber = accountNumber;
        this.ifscCode = ifscCode;
        this.sellerStatus = sellerStatus;
        this.userRole = userRole;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.resetToken = resetToken;
        this.tokenExpiry = tokenExpiry;
    }

    public Long getSellerId() {
        return sellerId;
    }

    public void setSellerId(Long sellerId) {
        this.sellerId = sellerId;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getMobileNumber() {
        return mobileNumber;
    }

    public void setMobileNumber(String mobileNumber) {
        this.mobileNumber = mobileNumber;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getStoreName() {
        return storeName;
    }

    public void setStoreName(String storeName) {
        this.storeName = storeName;
    }

    public StoreCategory getStoreCategory() {
        return storeCategory;
    }

    public void setStoreCategory(StoreCategory storeCategory) {
        this.storeCategory = storeCategory;
    }

    public String getPickupAddress() {
        return pickupAddress;
    }

    public void setPickupAddress(String pickupAddress) {
        this.pickupAddress = pickupAddress;
    }

    public ShippingPreference getShippingPreference() {
        return shippingPreference;
    }

    public void setShippingPreference(ShippingPreference shippingPreference) {
        this.shippingPreference = shippingPreference;
    }

    public Boolean getHasGst() {
        return hasGst;
    }

    public void setHasGst(Boolean hasGst) {
        this.hasGst = hasGst;
    }

    public String getGstNumber() {
        return gstNumber;
    }

    public void setGstNumber(String gstNumber) {
        this.gstNumber = gstNumber;
    }

    public String getPanNumber() {
        return panNumber;
    }

    public void setPanNumber(String panNumber) {
        this.panNumber = panNumber;
    }

    public String getTaxDocument() {
        return taxDocument;
    }

    public void setTaxDocument(String taxDocument) {
        this.taxDocument = taxDocument;
    }

    public String getBankName() {
        return bankName;
    }

    public void setBankName(String bankName) {
        this.bankName = bankName;
    }

    public String getAccountNumber() {
        return accountNumber;
    }

    public void setAccountNumber(String accountNumber) {
        this.accountNumber = accountNumber;
    }

    public String getIfscCode() {
        return ifscCode;
    }

    public void setIfscCode(String ifscCode) {
        this.ifscCode = ifscCode;
    }

    public SellerStatus getSellerStatus() {
        return sellerStatus;
    }

    public void setSellerStatus(SellerStatus sellerStatus) {
        this.sellerStatus = sellerStatus;
    }

    public Role getUserRole() {
        return userRole;
    }

    public void setUserRole(Role userRole) {
        this.userRole = userRole;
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

    public String getResetToken() {
        return resetToken;
    }

    public void setResetToken(String resetToken) {
        this.resetToken = resetToken;
    }

    public LocalDateTime getTokenExpiry() {
        return tokenExpiry;
    }

    public void setTokenExpiry(LocalDateTime tokenExpiry) {
        this.tokenExpiry = tokenExpiry;
    }
}
