package com.sasi.Mango.Service.MultiVendorService;


import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.sasi.Mango.Entity.MultiVendor.Seller;

import java.util.List;

@Service
public interface SellerService {

    ResponseEntity<?> createSellerAccount(Seller seller, HttpServletRequest http);

    ResponseEntity<?> approveSeller(Long id, HttpServletRequest http);

    ResponseEntity<?> generateAndSendOtp(String email);

    Long countOfApplicants();

    Long countOfApplicantsPending();

    Long countOfApplicantsApproved();

    List<Seller> getAll();

    ResponseEntity<?> login(Seller seller, HttpServletResponse response);

    ResponseEntity<?> logOut(HttpServletResponse response);

}
