package com.sasi.Mango.Repository.MultiVendorRepository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.sasi.Mango.Entity.MultiVendor.Otp;

import java.util.Optional;

public interface OtpRepository extends JpaRepository<Otp, Long> {

    Optional<Otp>  findByEmail(String email);
}
