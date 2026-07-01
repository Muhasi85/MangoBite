package com.sasi.Mango.Repository;

import java.util.List;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.sasi.Mango.Entity.Gallery;


@Repository
public interface GalleryRepository extends JpaRepository<Gallery, Long> {
    // You can add custom queries if needed
	 List<Gallery> findByProduct_ProductId(Long productID);
}
