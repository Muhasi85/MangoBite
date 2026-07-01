package com.sasi.Mango.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

@Entity
@Table(name = "gallery")
public class Gallery {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long galleryId;

    @Column(nullable = false)
    private String imageURL;

    @Column(nullable = false)
    private Boolean isPrimaryImage = false;


	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "product_id")
	private Product product;


	private String description;

	public Gallery(){}

	public Gallery(Long galleryId, String imageURL, Boolean isPrimaryImage, Product product, String description) {
		this.galleryId = galleryId;
		this.imageURL = imageURL;
		this.isPrimaryImage = isPrimaryImage;
		this.product = product;
		this.description = description;
	}

	public Long getGalleryId() {
		return galleryId;
	}

	public void setGalleryId(Long galleryId) {
		this.galleryId = galleryId;
	}

	public String getImageURL() {
		return imageURL;
	}

	public void setImageURL(String imageURL) {
		this.imageURL = imageURL;
	}

	public Boolean getPrimaryImage() {
		return isPrimaryImage;
	}

	public void setPrimaryImage(Boolean primaryImage) {
		isPrimaryImage = primaryImage;
	}

	public Product getProduct() {
		return product;
	}

	public void setProduct(Product product) {
		this.product = product;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}
}

