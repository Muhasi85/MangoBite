package com.sasi.Mango.Service;


import org.springframework.http.ResponseEntity;

import com.sasi.Mango.Dto.CategoryDto;
import com.sasi.Mango.Entity.Category;

import java.util.List;

public interface CategoryService {

    ResponseEntity<?> addCategory(CategoryDto category);

    List<CategoryDto> getAllCategories();

    ResponseEntity<?> getCategoryById(Long id);

    Category updateCategory(Long id, Category updatedCategory);

    void deleteCategory(Long id);

    //ResponseEntity<List<Category>> getCategoryWithProductCount(Long categoryId);
 }
