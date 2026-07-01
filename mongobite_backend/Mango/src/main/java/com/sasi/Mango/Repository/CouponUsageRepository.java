


package com.sasi.Mango.Repository;

import com.sasi.Mango.Entity.CouponUsage;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CouponUsageRepository extends JpaRepository<CouponUsage, Long> {

    Optional<CouponUsage> findByUserIdAndCoupon_CouponId(Long userId, Long couponId);
}