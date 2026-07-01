package com.sasi.Mango.Service.MultiVendorService;


import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwt;
import jakarta.mail.internet.MimeMessage;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.sasi.Mango.Config.JwtProvider;
import com.sasi.Mango.Dto.UserDto;
import com.sasi.Mango.Entity.User;
import com.sasi.Mango.Entity.Enum.Role;
import com.sasi.Mango.Entity.Enum.SellerStatus;
import com.sasi.Mango.Entity.MultiVendor.Otp;
import com.sasi.Mango.Entity.MultiVendor.Seller;
import com.sasi.Mango.Repository.UserRepository;
import com.sasi.Mango.Repository.MultiVendorRepository.OtpRepository;
import com.sasi.Mango.Repository.MultiVendorRepository.SellerRepository;

import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class SellerServiceImpl implements SellerService {

    @Autowired
    private SellerRepository sellerRepository;

    @Autowired
    private JwtProvider jwtProvider;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JavaMailSender javaMailSender;

    @Autowired
    private OtpRepository otpRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    private final Map<String, User> pendingUsers = new ConcurrentHashMap<>();


    public void savePendingUser(String email, User user) {
        pendingUsers.put(email, user);
    }


    public ResponseEntity<?> generateAndSendOtp(String email) {

        String otp = String.format("%06d", new Random().nextInt(999999));

        Otp otpEntity = new Otp();
        otpEntity.setEmail(email);
        otpEntity.setOtp(otp);
        Otp created =  otpRepository.save(otpEntity);

        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("noreply@vibesystem.in");
        message.setTo(email);
        message.setSubject("Your OTP for Registration");
        message.setText("Your OTP is: " + otp + "\n\nValid for 10 minutes.");

        System.out.println(" message : " + message);
        javaMailSender.send(message);

        return ResponseEntity.ok("");

    }


    public boolean verifyOtp(String email, String otp) {

        System.out.println(" Otp : "+ otp);
        System.out.println(" email : "+ email);

        Otp findingEmail = otpRepository.findByEmail(email).orElseThrow(
                () -> new RuntimeException(" Email is not found ...")
        );

        if (findingEmail == null) {
            System.out.println(" i am trigger  1");
            return false;
        };
        System.out.println(" DB value : "+ findingEmail.getOtp());
        if (findingEmail.getOtp().equals(otp)){
            System.out.println(" i am trigger  2");
            otpRepository.deleteById(findingEmail.getId());
            return true;
        }else{
            System.out.println(" i am trigger  3");
            return false;
        }
    }

    @Override
    public ResponseEntity<?> createSellerAccount(Seller seller, HttpServletRequest http) {
        try{

            System.out.println(" Seller : " + seller.getGstNumber());
            if (seller.getPanNumber() != null && !seller.getPanNumber().isBlank()) {
                String panRegex = "^[A-Z]{5}[0-9]{4}[A-Z]{1}$";

                if (!seller.getPanNumber().matches(panRegex)) {
                    return ResponseEntity.badRequest().body("Invalid PAN format");
                }
            }

            if (seller.getGstNumber() != null && !seller.getGstNumber().isBlank()) {
                String gstRegex = "^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[A-Z0-9]{1}Z[0-9A-Z]{1}$";

                if (!seller.getGstNumber().matches(gstRegex)) {
                    return ResponseEntity.badRequest().body("Invalid GST format");
                }
            }

            if ((seller.getPanNumber() == null || seller.getPanNumber().isBlank()) &&
                    (seller.getGstNumber() == null || seller.getGstNumber().isBlank())) {
                return ResponseEntity.badRequest().body("Provide either PAN or GST");
            }

            Seller newSeller = new Seller();
            newSeller.setEmail(seller.getEmail());
            newSeller.setMobileNumber(seller.getMobileNumber());
            newSeller.setPanNumber(seller.getPanNumber());
            newSeller.setGstNumber(seller.getGstNumber());
            newSeller.setStoreName(seller.getStoreName());
            newSeller.setStoreCategory(seller.getStoreCategory());
            newSeller.setPickupAddress(seller.getPickupAddress());
            newSeller.setShippingPreference( seller.getShippingPreference());
            newSeller.setBankName(seller.getBankName());
            newSeller.setAccountNumber(seller.getAccountNumber());
            newSeller.setIfscCode(seller.getIfscCode());
            newSeller.setTaxDocument(seller.getTaxDocument());
            newSeller.setSellerStatus(SellerStatus.Pending);

            Seller createdSeller = sellerRepository.save(newSeller);

            return ResponseEntity.ok(createdSeller);
        } catch (RuntimeException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseEntity<?> approveSeller(Long id, HttpServletRequest http) {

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
            String username = payload.getSubject();
            System.out.println(username);

            User loginUser = userRepository.findByUserName(username).orElseThrow(
                    () -> new RuntimeException("user is not found ...")
            );

            if(loginUser.getUserRole() != Role.Admin ){
                throw new RuntimeException(" you do not have access to view this page ");
            }



            String token_ = UUID.randomUUID().toString();
            Seller seller = sellerRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Seller Record is not found"));
            seller.setSellerStatus(SellerStatus.Approved);
            seller.setResetToken(token_);
            seller.setTokenExpiry(LocalDateTime.now().plusMinutes(15));
            seller.setUserRole(Role.Seller);
            sellerRepository.save(seller);

            try {
                String link = "http://localhost:5173/set-password?token=" + token_;

                MimeMessage message = javaMailSender.createMimeMessage();
                MimeMessageHelper helper = new MimeMessageHelper(message, true);

                helper.setFrom("noreply@vibesystem.in");
                helper.setTo(seller.getEmail());
                helper.setSubject("Welcome! Set Your Password to Start Selling");

                String htmlContent =
                        "<p>Hi " + seller.getStoreName() + ",</p>" +

                                "<p>Welcome aboard!  Your seller account has been approved.</p>" +

                                "<p>To get started, please set your password using the link below:</p>" +

                                "<p> <b>Set Your Password:</b><br>" +
                                "<a href='" + link + "'>" + link + "</a></p>" +

                                "<p>This link is valid for a limited time.</p>" +

                                "<p>Once your password is set, you can log in and start selling.</p>" +

                                "<p>If you didn’t request this, please ignore this email.</p>" +

                                "<p>Best regards,<br>The Team</p>";

                helper.setText(htmlContent, true);

                javaMailSender.send(message);

            } catch (Exception e) {
                e.printStackTrace();
            }
            return ResponseEntity.ok("Seller approved");
        } catch (RuntimeException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public Long countOfApplicants() {
        return sellerRepository.count();
    }

    @Override
    public Long countOfApplicantsPending() {
        return sellerRepository.countBySellerStatus(SellerStatus.Pending);
    }

    @Override
    public Long countOfApplicantsApproved() {
        return sellerRepository.countBySellerStatus(SellerStatus.Approved);
    }

    @Override
    public List<Seller> getAll() {
        return sellerRepository.findAll();
    }

    @Override
    public ResponseEntity<?> login(Seller seller, HttpServletResponse http) {
        try{

            Optional<Seller> pendingUser = sellerRepository
                    .findByEmailAndSellerStatus(seller.getEmail(), SellerStatus.Pending);

            if(pendingUser.isPresent()){

                Map<String, Object> response = new HashMap<>();
                response.put("errMessage", " Your Account is under Review after few more minitues try Again... ");
                response.put("success", false);

                return  ResponseEntity.ok(response);
            }

            Seller existingSeller = sellerRepository.findByEmailAndSellerStatus(seller.getEmail(), SellerStatus.Approved).
                    orElseThrow( () -> new RuntimeException(" Seller Record is not Found..."));

            System.out.println(existingSeller.getUserRole().name());

            if( !passwordEncoder.matches( seller.getPassword(), existingSeller.getPassword() )){
                return ResponseEntity.badRequest().body(" Wrong Credentials");
            }

            String token = jwtProvider.generatedToken(existingSeller.getEmail(), existingSeller.getUserRole().name());

            UserDto loginResponse = new UserDto();
            loginResponse.setUserId(existingSeller.getSellerId());
            loginResponse.setEmail(existingSeller.getEmail());
//            loginResponse.setAddress(existingSeller.getAddress());
//            loginResponse.setPincode(existingSeller.getPincode());
//            loginResponse.setProfilePic(existingSeller.getProfilePic());
//            loginResponse.setPhoneNumber(existingSeller.getPhoneNumber());
            loginResponse.setUserRole( existingSeller.getUserRole());
            loginResponse.setCreatedAt( existingSeller.getCreatedAt());
            loginResponse.setUsername( existingSeller.getStoreName() );
            loginResponse.setToken( token );

            Cookie cookie = new Cookie("access_token", token);
            cookie.setHttpOnly(true);
            cookie.setSecure(false);
            cookie.setPath("/");
            cookie.setMaxAge(24 * 60 * 60);
            http.addCookie(cookie);

            return ResponseEntity.ok().body(loginResponse);


        } catch (RuntimeException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public ResponseEntity<?> logOut(HttpServletResponse response) {
        return null;
    }

}
