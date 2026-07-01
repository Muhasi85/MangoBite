
package com.sasi.Mango.Entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
public class CouponUsage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long couponUsageId;

    private Long userId;
    private String userName;

    @ManyToOne
    @JoinColumn(name = "coupon_id")
    private Coupon coupon;

    private LocalDateTime usedDate;

	public CouponUsage(){}

	public CouponUsage(Long couponUsageId, Long userId, String userName, Coupon coupon, LocalDateTime usedDate) {
		this.couponUsageId = couponUsageId;
		this.userId = userId;
		this.userName = userName;
		this.coupon = coupon;
		this.usedDate = usedDate;
	}

	public Long getCouponUsageId() {
		return couponUsageId;
	}

	public void setCouponUsageId(Long couponUsageId) {
		this.couponUsageId = couponUsageId;
	}

	public Long getUserId() {
		return userId;
	}

	public void setUserId(Long userId) {
		this.userId = userId;
	}

	public String getUserName() {
		return userName;
	}

	public void setUserName(String userName) {
		this.userName = userName;
	}

	public Coupon getCoupon() {
		return coupon;
	}

	public void setCoupon(Coupon coupon) {
		this.coupon = coupon;
	}

	public LocalDateTime getUsedDate() {
		return usedDate;
	}

	public void setUsedDate(LocalDateTime usedDate) {
		this.usedDate = usedDate;
	}
}