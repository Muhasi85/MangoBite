package com.sasi.Mango.Service.GstVerify;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public interface GstVerifyService {

    ResponseEntity<?> verifyGstNo(HttpServletRequest http, Map<String, String> gstin);

}
