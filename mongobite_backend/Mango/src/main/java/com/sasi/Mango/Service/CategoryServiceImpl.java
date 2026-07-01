package com.sasi.Mango.Service;



import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.sasi.Mango.Dto.CategoryDto;
import com.sasi.Mango.Entity.Category;
import com.sasi.Mango.Repository.CategoryRepository;
import com.sasi.Mango.Repository.ProductRepository;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class CategoryServiceImpl implements CategoryService {

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private ProductRepository productRepository;

    public ResponseEntity<?> addCategory(CategoryDto category) {

        Category newCategory = new Category();
        newCategory.setCategoryName(category.getCategoryName());
        newCategory.setCategoryDesc(category.getCategoryDesc());
        newCategory.setCategoryImageUrl(category.getCategoryImageUrl());
        newCategory.setCreatedAt(LocalDateTime.now().withNano(0));
        newCategory.setUpdatedAt(LocalDateTime.now().withNano(0));
        Category savedCategory = categoryRepository.save(newCategory);
        System.out.println(LocalDateTime.now().withNano(0));

        CategoryDto categoryResponse = new CategoryDto();
        categoryResponse.setCategoryId(savedCategory.getCategoryId());
        categoryResponse.setCategoryName(savedCategory.getCategoryName());
        categoryResponse.setCategoryDesc(savedCategory.getCategoryDesc());
        categoryResponse.setCategoryImageUrl(savedCategory.getCategoryImageUrl());
        categoryResponse.setCreatedAt(savedCategory.getCreatedAt());
        categoryResponse.setUpdatedAt(savedCategory.getUpdatedAt());
        return ResponseEntity.ok(categoryResponse);
    }

    public List<CategoryDto> getAllCategories() {
        List<Category> categories = categoryRepository.findAll();

        return categories.stream().map(category -> {

            long count = productRepository
                    .countByCategory_CategoryId(category.getCategoryId());

            CategoryDto convet_CategoryDto = new CategoryDto();
            convet_CategoryDto.setCategoryId(category.getCategoryId());
            convet_CategoryDto.setCategoryName(category.getCategoryName());
            convet_CategoryDto.setCategoryDesc(category.getCategoryDesc());
            convet_CategoryDto.setCategoryImageUrl(category.getCategoryImageUrl());
            convet_CategoryDto.setCreatedAt(category.getCreatedAt());
            convet_CategoryDto.setUpdatedAt(category.getUpdatedAt());
            convet_CategoryDto.setProductCount(count);

            return convet_CategoryDto;
        }).toList();

    }

    public ResponseEntity<?> getCategoryById(Long id) {

         Category find_Category =  categoryRepository.findById(id).orElseThrow(
                 ()-> new RuntimeException(" Category is not found ...!")
         );
        return ResponseEntity.ok(find_Category);
    }

    public Category updateCategory(Long id, Category updatedCategory) {
        return categoryRepository.findById(id).map(category -> {
            category.setCategoryName(updatedCategory.getCategoryName());
            category.setCategoryImageUrl(updatedCategory.getCategoryImageUrl());
            return categoryRepository.save(category);
        }).orElse(null);
    }

    public void deleteCategory(Long id) {
        categoryRepository.deleteById(id);
    }

}
