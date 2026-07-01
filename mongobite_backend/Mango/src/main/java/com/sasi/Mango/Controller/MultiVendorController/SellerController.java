package com.sasi.Mango.Controller.MultiVendorController;


import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.sasi.Mango.Entity.User;
import com.sasi.Mango.Entity.MultiVendor.Seller;
import com.sasi.Mango.Repository.UserRepository;
import com.sasi.Mango.Repository.MultiVendorRepository.SellerRepository;
import com.sasi.Mango.Service.MultiVendorService.SellerService;
import com.sasi.Mango.Service.MultiVendorService.SellerServiceImpl;

import java.io.File;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/seller")
public class SellerController {

    @Autowired
    private SellerService sellerService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SellerServiceImpl sellerserviceimpl;

    @Autowired
    private SellerRepository sellerRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Value("${app.base-url}")
    private String baseUrl;

    @PostMapping("/create/seller-account")
    public ResponseEntity<?> createSellerAccount(@RequestBody Seller seller, HttpServletRequest http){
        return sellerService.createSellerAccount(seller, http);
    }

    @PutMapping("/admin/seller/{id}/approve")
    public ResponseEntity<?> approveSeller(@PathVariable Long id, HttpServletRequest http) {
        return sellerService.approveSeller(id, http);
    }

    @PostMapping("/send-otp")
    public ResponseEntity<?> sendOtp(@RequestBody User user) {

        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException(" User already exists. ");
        }
        sellerserviceimpl.savePendingUser(user.getEmail(), user);

        // Send OTP
        sellerserviceimpl.generateAndSendOtp(user.getEmail());
        Map<String, Object> response = new HashMap<>();
        response.put("message", "OTP sent to " + user.getEmail());
        response.put("success", true);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/verify-otp")
    public boolean verifyOtp(@RequestBody Map<String, String> body) {

        String email = body.get("email");
        String otp = body.get("otp");

        return sellerserviceimpl.verifyOtp(email, otp);
    }


    @PostMapping("/upload")
    public ResponseEntity<?> uploadImage(@RequestParam("file") MultipartFile file) {
        try {
            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();

            String uploadDir;
            System.out.println("baseUrl  : "+ baseUrl);
            String os = System.getProperty("os.name");
            System.out.println("OS : "+ os);
            String dir  = System.getProperty("user.dir");
            System.out.println("Dir : "+ dir);
            if (System.getProperty("os.name").toLowerCase().contains("win")) {
                uploadDir = System.getProperty("user.dir") + "/ecommerce/uploads/";
            } else {
                uploadDir = "/opt/uploads/ecm_images/";
            }

            String path = uploadDir + fileName;

            File dest = new File(path);
            file.transferTo(dest);

//            String baseUrl = ServletUriComponentsBuilder
//                    .fromCurrentRequestUri()
//                    .replacePath(null)
//                    .build()
//                    .toUriString();

            String imageUrl = baseUrl + "/images/" + fileName;

            Map<String, Object> response = new HashMap<>();
            response.put("fileName", fileName);
            response.put("url", imageUrl);

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/get/count-of-applicants")
    public Long countOfApplicants(){
        return sellerService.countOfApplicants();
    }

    @GetMapping("/get/count-of-applicants-pending")
    public Long countOfApplicantsPending(){
        return sellerService.countOfApplicantsPending();
    }


    @GetMapping("/get/count-of-applicants-approved")
    public Long countOfApplicantsApproved(){
        return sellerService.countOfApplicantsApproved();
    }



    @GetMapping("/get-all")
    public List<Seller> getAll(){
        return sellerService.getAll();
    }


    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Seller seller, HttpServletResponse response){
        return sellerService.login(seller, response);

    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpServletResponse response){

        //return sellerService.logout(response);
        return ResponseEntity.ok("");
    }

    @PostMapping("/set-password")
    public ResponseEntity<?> setPassword(@RequestBody Map<String, String> req) {

        String token = req.get("token");
        String newPassword = req.get("password");

        Seller seller = sellerRepository.findByResetToken(token).orElseThrow(
                () -> new RuntimeException(" token is not valid, please try Again ...!")
        );

        if (seller == null) {
            return ResponseEntity.badRequest().body("Invalid token");
        }

        if (seller.getTokenExpiry().isBefore(LocalDateTime.now())) {
            return ResponseEntity.badRequest().body("Token expired");
        }
        seller.setPassword(passwordEncoder.encode(newPassword));
        seller.setResetToken(null);
        seller.setTokenExpiry(null);

        sellerRepository.save(seller);

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Password set successfully");
        response.put("success", true);
        return ResponseEntity.ok(response);
    }

}
