package com.sasi.Mango.Service;


import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;

import com.razorpay.RazorpayException;
import com.sasi.Mango.Dto.CreateOrderDto;

public interface PaymentService {

    ResponseEntity<?> createOrder(Long paymentAmount, CreateOrderDto cartItems, HttpServletRequest http)  throws RazorpayException;

}
