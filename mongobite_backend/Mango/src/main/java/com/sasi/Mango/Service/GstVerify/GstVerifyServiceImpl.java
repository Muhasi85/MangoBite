package com.sasi.Mango.Service.GstVerify;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.Map;

@Service
public class GstVerifyServiceImpl implements GstVerifyService {

    private static final String API_KEY  = "c8b0bb3190msh2d69b99ec1299f3p11f482jsn960f7dd471f1";
    private static final String API_HOST = "gst-return-status.p.rapidapi.com";
    private static final String BASE_URL = "https://gst-return-status.p.rapidapi.com/free/gstin/";

    private final HttpClient httpClient = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(10)).build();

    @Override
    public ResponseEntity<?> verifyGstNo(HttpServletRequest http, Map<String, String> gstinValue) {

            String gstin = gstinValue.get("gstin");
            //System.out.println(" gstin : "+ gstin);
            if (gstin != null)
                gstin = gstin.trim().toUpperCase();

            if (!isValidFormat(gstin)) {
                return  ResponseEntity.ok("Invalid GST format: " + gstin);
            }

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(BASE_URL + gstin))
                    .timeout(Duration.ofSeconds(15))
                    .header("x-rapidapi-key",  API_KEY)
                    .header("x-rapidapi-host", API_HOST)
                    .header("Content-Type",    "application/json")
                    .GET()
                    .build();

            try {

                HttpResponse<String> response = httpClient.send(
                        request,
                        HttpResponse.BodyHandlers.ofString()
                );

                if (response.statusCode() != 200) {
                    return ResponseEntity.ok(
                            "API error — HTTP " + response.statusCode()
                    );
                }

                String body = response.body();

                // ── Parse JSON manually (no Gson needed) ────────────
                // The response looks like:
                // { "data": { "lgnm":"...", "sts":"Active", ... } }

                // Check if data key exists
                if (!body.contains("\"data\"")) {
                    return ResponseEntity.ok("GSTIN not found in database");
                }

                return ResponseEntity.ok(body);

            } catch (java.net.http.HttpTimeoutException e) {
                return ResponseEntity.ok("Request timed out — try again");
            } catch (java.io.IOException e) {
                return ResponseEntity.ok("Network error: " + e.getMessage());
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                return ResponseEntity.ok("Request interrupted");
            } catch (Exception e) {
                return ResponseEntity.ok("Unexpected error: " + e.getMessage());
            }


    }

    private boolean isValidFormat(String gstin) {
        //System.out.println( " Gst in : " + gstin);
        if (gstin == null || gstin.isBlank())
            return false;
        String pattern =
                "^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$";
        return gstin.toUpperCase().matches(pattern);
    }

}
