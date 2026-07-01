
package com.sasi.Mango.Service;

import com.sasi.Mango.Dto.CouponDto;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;

public interface CouponService {

    ResponseEntity<?> createCoupon(CouponDto couponDto);

    ResponseEntity<?> getAllCoupons();

    ResponseEntity<?> getCouponById(Long couponId);

    ResponseEntity<?> applyCoupon(HttpServletRequest http, String couponCode);

    ResponseEntity<?> deleteCoupon( Long couponId );
}