package com.sasi.Mango.Service.MultiVendorService;




import io.jsonwebtoken.Claims;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;

import com.sasi.Mango.Config.JwtProvider;
import com.sasi.Mango.Entity.Enum.Role;
import com.sasi.Mango.Entity.Enum.SellerStatus;
import com.sasi.Mango.Entity.MultiVendor.Seller;
import com.sasi.Mango.Entity.MultiVendor.SellerCategory;
import com.sasi.Mango.Repository.MultiVendorRepository.SellerCategoryRepository;
import com.sasi.Mango.Repository.MultiVendorRepository.SellerRepository;

import java.io.File;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class SellerCategoryServiceImpl implements SellerCategoryService{

    @Autowired
    private JwtProvider jwtProvider;

    @Autowired
    private SellerRepository sellerRepository;

    @Autowired
    private SellerCategoryRepository sellerCategoryRepository;

    @Value("${app.base-url}")
    private String baseUrl;

    @Override
    public ResponseEntity<?> createSellerCategory(SellerCategory sellerCategory, HttpServletRequest http) {

        try{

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

            Seller loginSeller = sellerRepository.findByEmailAndSellerStatus(email,  SellerStatus.Approved).orElseThrow(
                    () -> new RuntimeException("Seller Account is not found ...!")
            );

            if(loginSeller.getUserRole() != Role.Seller ){
                throw new RuntimeException(" you do not have access to view this page ");
            }

            SellerCategory category = new SellerCategory();
            category.setCategoryName(sellerCategory.getCategoryName());
            category.setCategoryDesc(sellerCategory.getCategoryDesc());
            category.setCategoryImageUrl(sellerCategory.getCategoryImageUrl());
            category.setCreatedAt(LocalDateTime.now().withNano(0));
            category.setUpdatedAt(LocalDateTime.now().withNano(0));
            category.setSeller(loginSeller);
            SellerCategory savedCategories = sellerCategoryRepository.save(category);

            return ResponseEntity.ok(savedCategories);
        } catch (RuntimeException e) {
            throw new RuntimeException(e);
        }

    }


    @Override
    public ResponseEntity<?> getAllCategory(HttpServletRequest http) {
        try{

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

            Seller loginSeller = sellerRepository.findByEmailAndSellerStatus(email,  SellerStatus.Approved).orElseThrow(
                    () -> new RuntimeException("Seller Account is not found ...!")
            );

            if(loginSeller.getUserRole() != Role.Seller ){
                throw new RuntimeException(" you do not have access to view this page ");
            }

            List<SellerCategory> getCategorieswithSellerId  = sellerCategoryRepository.findBySeller(loginSeller);

            if (getCategorieswithSellerId.isEmpty()) {
                throw new RuntimeException("No categories found for this seller");
            }

            return ResponseEntity.ok(getCategorieswithSellerId);
        } catch (RuntimeException e) {
            throw new RuntimeException(e);
        }
    }

    @PostMapping("/upload")
    public ResponseEntity<?> uploadImage(@RequestParam("file") MultipartFile file) {
        try {
            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();

            String uploadDir;
            System.out.println("baseUrl  : "+ baseUrl);
            String os = System.getProperty("os.name");
            //System.out.println("OS : "+ os);
            String dir  = System.getProperty("user.dir");
            //System.out.println("Dir : "+ dir);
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

}
