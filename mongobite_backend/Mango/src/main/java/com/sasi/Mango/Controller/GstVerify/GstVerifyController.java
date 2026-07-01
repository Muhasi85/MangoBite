package com.sasi.Mango.Controller.GstVerify;


import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import com.sasi.Mango.Service.GstVerify.GstVerifyService;

import java.util.Map;

@RestController
@RequestMapping("/api/gst")
public class GstVerifyController {

    @Autowired
    private GstVerifyService gstVerifyService;

    @PostMapping("/verify")
    ResponseEntity<?> verifyGstNo(@RequestBody Map<String, String> gstin, HttpServletRequest http){
        return gstVerifyService.verifyGstNo(http, gstin);
    }


}
