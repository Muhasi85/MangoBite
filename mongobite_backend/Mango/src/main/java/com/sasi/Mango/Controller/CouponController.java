
package com.sasi.Mango.Controller;

import com.sasi.Mango.Dto.CouponDto;
import com.sasi.Mango.Service.CouponService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/coupon")
public class CouponController {

    @Autowired
    private CouponService couponService;

    @PostMapping("/create")
    public ResponseEntity<?> createCoupon(
            @RequestBody CouponDto couponDto) {
        return couponService.createCoupon(couponDto);
    }

    @GetMapping("/all")
    public ResponseEntity<?> getAllCoupons() {

        return couponService.getAllCoupons();
    }

    @GetMapping("/{couponId}")
    public ResponseEntity<?> getCouponById(
            @PathVariable Long couponId) {

        return couponService.getCouponById(couponId);
    }

    @PostMapping("/apply")
    public ResponseEntity<?> applyCoupon(HttpServletRequest http, @PathVariable String couponCode) {
        return couponService.applyCoupon( http, couponCode);
    }

    @DeleteMapping("/delete/{couponId}")
    public ResponseEntity<?> deleteCoupon(
            @PathVariable Long couponId) {

        return couponService.deleteCoupon(couponId);
    }
}