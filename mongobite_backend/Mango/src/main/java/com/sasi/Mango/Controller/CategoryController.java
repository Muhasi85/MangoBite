package com.sasi.Mango.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import com.sasi.Mango.Dto.CategoryDto;
import com.sasi.Mango.Service.CategoryService;

import java.io.File;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {

    @Autowired
    private CategoryService categoryService;


    @Value("${app.base-url}")
    private String baseUrl;

//    @PostMapping("/create")
//    public ResponseEntity<?> createCategory(@RequestBody String raw) {
//        System.out.println(raw);
//        return ResponseEntity.ok("OK");
//    }

    @PostMapping("/add")
    public ResponseEntity<?> addCategory(@RequestBody CategoryDto category) {
        System.out.println(category.getCategoryDesc());
        return categoryService.addCategory(category);
    }

    @GetMapping
    public List<CategoryDto> getAllCategories() {
        return categoryService.getAllCategories();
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


//    @GetMapping("/{id}")
//    public ResponseEntity<?> getCategoryById(@PathVariable Long id){
//        return categoryService.getCategoryById(id);
//    }

//    @GetMapping("/categories-with-product-count")
//    public ResponseEntity<List<Category>> getCategoryWithProductCount(@PathVariable Long categoryId) {
//        return categoryService.getCategoryWithProductCount(categoryId);
//    }

//    @PutMapping("/update/{id}")
//    public Category updateCategory(
//            @PathVariable Long id,
//            @RequestBody Category category) {
//        return categoryService.updateCategory(id, category);
//    }
//
//    @DeleteMapping("/delete/{id}")
//    public String deleteCategory(@PathVariable Long id) {
//        categoryService.deleteCategory(id);
//        return "Category deleted successfully";
//    }
}
