package com.sasi.Mango.Controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.sasi.Mango.Entity.Gallery;
import com.sasi.Mango.Service.GalleryService;

import java.util.List;

@RestController
@RequestMapping("/api/gallery")
public class GalleryController {

	@Autowired
	private GalleryService galleryService;

    @PostMapping("/add/{productId}")
    public Gallery addGallery(@PathVariable Long productId, @RequestBody Gallery gallery) {
        return galleryService.addGallery(productId, gallery);
    }

   @GetMapping("/all")
    public List<Gallery> getAllGalleries() {
        return galleryService.getAllGalleries();
    }

   @GetMapping("/product/{productId}")
    public List<Gallery> getGalleriesByProduct(@PathVariable Long productId) {
        return galleryService.getGalleriesByProduct(productId); // ✅ fixed method call
    }

    @PutMapping("/update/{id}")
    public Gallery updateGallery(@PathVariable Long id, @RequestBody Gallery gallery) {
        return galleryService.updateGallery(id, gallery);
    }

   @DeleteMapping("/delete/{id}")
    public void deleteGallery(@PathVariable Long id) {
        galleryService.deleteGallery(id);
    }
}