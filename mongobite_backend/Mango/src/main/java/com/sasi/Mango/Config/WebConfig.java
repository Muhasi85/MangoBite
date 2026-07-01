package com.sasi.Mango.Config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {

        String uploadPath;

        if (System.getProperty("os.name").toLowerCase().contains("win")) {
            uploadPath = "file:///" + System.getProperty("user.dir") + "/ecommerce/uploads/";
        } else {
            uploadPath = "file:/opt/uploads/ecm_images/";
        }

        registry.addResourceHandler("/images/**")
                .addResourceLocations(uploadPath);
    }
}

// registry.addResourceHandler("/upload/**")
//                    .addResourceLocations("file:upload/");
