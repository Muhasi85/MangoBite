
package com.sasi.Mango.Service;

import com.sasi.Mango.Config.JwtProvider;
import com.sasi.Mango.Dto.CouponDto;
import com.sasi.Mango.Entity.Coupon;
import com.sasi.Mango.Entity.CouponUsage;
import com.sasi.Mango.Entity.Enum.CouponStatus;
import com.sasi.Mango.Entity.User;
import com.sasi.Mango.Repository.CouponRepository;
import com.sasi.Mango.Repository.CouponUsageRepository;
import com.sasi.Mango.Repository.UserRepository;
import io.jsonwebtoken.Claims;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class CouponServiceImpl implements CouponService {

    @Autowired
    private CouponRepository couponRepository;

    @Autowired
    private CouponUsageRepository couponUsageRepository;

    @Autowired
    private JwtProvider jwtProvider;

    @Autowired
    private UserRepository userRepository;

    @Override
    public ResponseEntity<?> createCoupon( CouponDto couponDto ) {

        try {

           Coupon coupon = new Coupon();
           String couponCode =
                UUID.randomUUID()
                        .toString()
                        .replace("-", "")
                        .substring(0, 6)
                        .toUpperCase();

            coupon.setCouponCode(couponCode);
            coupon.setCouponName(couponDto.getCouponName());
            coupon.setDiscountPercentage(couponDto.getDiscountPercentage());
            coupon.setExpiryDate(couponDto.getExpiryDate());
            coupon.setStatus(CouponStatus.ACTIVE);
            coupon.setCreatedAt(LocalDateTime.now());
            coupon.setUpdatedAt(LocalDateTime.now());
            Coupon saveCoupon = couponRepository.save(coupon);
            return ResponseEntity.ok(saveCoupon);

        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @Override
    public ResponseEntity<?> getAllCoupons() {

        try {
            List<Coupon> coupons = couponRepository.findAll();
            return ResponseEntity.ok(coupons);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @Override
    public ResponseEntity<?> getCouponById(Long couponId ) {
        try {

            Coupon coupon = couponRepository.findById(couponId).orElseThrow(
                    () -> new RuntimeException("Coupon Not Found"));
            return ResponseEntity.ok(coupon);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @Override
    public ResponseEntity<?> applyCoupon(HttpServletRequest http, String couponCode ) {

        try {

            String token = null;
            if (token == null) {
                if (http.getCookies() != null) {
                    for (Cookie cookie : http.getCookies()) {
                        if (cookie.getName().equals("access_token")) {
                            token = cookie.getValue();
                            System.out.println(token);
                        }
                    }
                }
            }
            if (token == null) {
                throw new RuntimeException("You are not Authenticated ...");
            }

            Claims payload = jwtProvider.getPayLoad(token);
            String email = payload.getSubject();
            System.out.println(email);

            User loginUser = userRepository.findByEmail(email).orElseThrow(
                    () ->  new RuntimeException(" Login User is not Found ....")
            );


            Coupon coupon = couponRepository.findByCouponCode(couponCode).orElseThrow(
                    () -> new RuntimeException(" Coupon is not valid provide another One ..."));

            if (coupon.getExpiryDate().isBefore(LocalDateTime.now())) {
                return ResponseEntity.badRequest().body("Coupon is Expired");
            }
            if (coupon.getStatus() != CouponStatus.ACTIVE) {
                return ResponseEntity.badRequest().body("Coupon Not Active");
            }

            //boolean alreadyUsed = couponUsageRepository.findByUserIdAndCoupon_CouponId(userId, coupon.getCouponId()).isPresent();

//            if (alreadyUsed) {
//                return ResponseEntity
//                        .badRequest()
//                        .body("Coupon Already Used");
//            }

            CouponUsage usage = new CouponUsage();
            usage.setUserId(loginUser.getUserId());
            usage.setUserName(loginUser.getUserName());
            usage.setCoupon(coupon);
            usage.setUsedDate(LocalDateTime.now());

            couponUsageRepository.save(usage);


            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Coupon Applied Successfully");
            response.put("data", coupon);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @Override
    public ResponseEntity<?> deleteCoupon(Long couponId) {
        try {

            Coupon coupon = couponRepository.findById(couponId).orElseThrow(
                    () -> new RuntimeException("Coupon Not Found"));
            couponRepository.delete(coupon);
            return ResponseEntity.ok("Coupon Deleted Successfully");
        } catch (Exception e) {

            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}