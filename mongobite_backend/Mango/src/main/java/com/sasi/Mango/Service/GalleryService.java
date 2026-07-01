package com.sasi.Mango.Service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.sasi.Mango.Entity.Gallery;
import com.sasi.Mango.Entity.Product;
import com.sasi.Mango.Repository.GalleryRepository;
import com.sasi.Mango.Repository.ProductRepository;

import java.util.List;
import java.util.Optional;

@Service
public class GalleryService {

    @Autowired
    private GalleryRepository galleryRepository;

    @Autowired
    private ProductRepository productRepository;

    // Add gallery image to a product
    public Gallery addGallery(Long productId, Gallery gallery) {

        // 1️⃣ Fetch product
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        // 2️⃣ Validate imageURL (IMPORTANT)
        if (gallery.getImageURL() == null || gallery.getImageURL().isBlank()) {
            throw new RuntimeException("imageURL is required");
        }

        // 3️⃣ Set product
        gallery.setProduct(product);

        // 4️⃣ Save
        return galleryRepository.save(gallery);
    }


    // Get all gallery images
    public List<Gallery> getAllGalleries() {
        return galleryRepository.findAll();
    }

    // Get gallery images by product
    public List<Gallery> getGalleriesByProduct(Long productId) {
        return galleryRepository.findByProduct_ProductId(productId);
    }

    // Update gallery image
    public Gallery updateGallery(Long id, Gallery updatedGallery) {
        Gallery gallery = galleryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Gallery not found"));

        gallery.setImageURL(updatedGallery.getImageURL());
        gallery.setPrimaryImage(updatedGallery.getPrimaryImage());
        gallery.setDescription(updatedGallery.getDescription());  // IMPORTANT

        return galleryRepository.save(gallery);
    }


    // Delete gallery image
    public void deleteGallery(Long id) {
        galleryRepository.deleteById(id);
    }
}

