package com.sasi.Mango.Repository;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.sasi.Mango.Entity.Category;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {
    // Optional: custom query methods can be added here
}

