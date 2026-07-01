
package com.sasi.Mango.Entity;

import com.sasi.Mango.Entity.Enum.CouponStatus;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class Coupon {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long couponId;

    @Column(unique = true)
    private String couponCode;

    private String couponName;

    private Double discountPercentage;

    private LocalDateTime expiryDate;

	@Enumerated(EnumType.STRING)
    private CouponStatus status;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

	public Coupon(){}

	public Coupon(Long couponId, String couponCode, String couponName, Double discountPercentage, LocalDateTime expiryDate, CouponStatus status, LocalDateTime createdAt, LocalDateTime updatedAt) {
		this.couponId = couponId;
		this.couponCode = couponCode;
		this.couponName = couponName;
		this.discountPercentage = discountPercentage;
		this.expiryDate = expiryDate;
		this.status = status;
		this.createdAt = createdAt;
		this.updatedAt = updatedAt;
	}

	public Long getCouponId() {
		return couponId;
	}

	public void setCouponId(Long couponId) {
		this.couponId = couponId;
	}

	public String getCouponCode() {
		return couponCode;
	}

	public void setCouponCode(String couponCode) {
		this.couponCode = couponCode;
	}

	public String getCouponName() {
		return couponName;
	}

	public void setCouponName(String couponName) {
		this.couponName = couponName;
	}

	public Double getDiscountPercentage() {
		return discountPercentage;
	}

	public void setDiscountPercentage(Double discountPercentage) {
		this.discountPercentage = discountPercentage;
	}

	public LocalDateTime getExpiryDate() {
		return expiryDate;
	}

	public void setExpiryDate(LocalDateTime expiryDate) {
		this.expiryDate = expiryDate;
	}

	public CouponStatus getStatus() {
		return status;
	}

	public void setStatus(CouponStatus status) {
		this.status = status;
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