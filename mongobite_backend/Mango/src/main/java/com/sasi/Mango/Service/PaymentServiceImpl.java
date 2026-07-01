package com.sasi.Mango.Service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;


import io.jsonwebtoken.Claims;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;


import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import com.sasi.Mango.Config.JwtProvider;
import com.sasi.Mango.Dto.CartItemDto;
import com.sasi.Mango.Dto.CreateOrderDto;
import com.sasi.Mango.Entity.OrderItem;
import com.sasi.Mango.Entity.Payment;
import com.sasi.Mango.Entity.User;
import com.sasi.Mango.Repository.OrderItemRepository;
import com.sasi.Mango.Repository.OrderRepository;
import com.sasi.Mango.Repository.PaymentRepository;
import com.sasi.Mango.Repository.ProductRepository;
import com.sasi.Mango.Repository.UserRepository;

@Service
public class PaymentServiceImpl implements PaymentService {

    @Autowired
    private PaymentRepository paymentRepo;

    @Autowired
    private OrderRepository orderRepo;

    @Autowired
    private OrderItemRepository orderItemRepository;

    @Autowired
    private JwtProvider jwtProvider;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    private String rzpySecretKey="iGxrm45aI7QnWlnswIEKOrlC";
    private String rzpyKey = "rzp_test_Stc1Cx3VOtPb20";

    private RazorpayClient client;

    @Override
    public ResponseEntity<?> createOrder(Long paymentAmount, CreateOrderDto cartItems, HttpServletRequest http) throws RazorpayException {

        String token = null;
        if (token == null) {
            if (http.getCookies() != null) {
                for (Cookie cookie : http.getCookies()) {

                    if (cookie.getName().equals("access_token")) {
                        token = cookie.getValue();
                        System.out.println(token);
                    }
                }
            }
        }
        if (token == null) {
            throw new RuntimeException("You are not Authenticated ...");
        }
//        String token = http.getHeader("Authorization");
        Claims payload = jwtProvider.getPayLoad(token);
        String email = payload.getSubject();
        System.out.println(email);
        User LoginUser = userRepository.findByEmail(email).orElseThrow(
                () -> new RuntimeException(" user is not Found ...!")
        );

        if(LoginUser == null){
            throw new RuntimeException(" Login User Can not be found ...");
        }

        JSONObject objectReq = new JSONObject();
        objectReq.put("amount", paymentAmount * 100);
        objectReq.put("currency", "INR");
        objectReq.put("receipt", LoginUser.getEmail());

        this.client = new RazorpayClient( rzpyKey, rzpySecretKey );

        com.razorpay.Order razorpayOrder = client.orders.create(objectReq);
        System.out.println(razorpayOrder);

        Payment createOrder = new Payment();
        createOrder.setUserId(LoginUser);
        createOrder.setUserName(LoginUser.getUserName());
        createOrder.setOrderId(razorpayOrder.get("id"));

        Number amount = (Number) razorpayOrder.get("amount");
        Double rupees = amount.doubleValue() / 100;
        createOrder.setPaymentAmount(rupees);

        createOrder.setOrderStatus(razorpayOrder.get("status"));
       Payment savedPayment =  paymentRepo.save(createOrder);

        Map<String, Object> response = new HashMap<>();
        response.put("orderId", razorpayOrder.get("id"));
        response.put("amount", razorpayOrder.get("amount"));
        response.put("currency", razorpayOrder.get("currency"));
        response.put("status", razorpayOrder.get("status"));


        for (CartItemDto cartItem : cartItems.getCartItems()) {

           // System.out.println(" product Id : " + cartItems.getProductId());
            System.out.println("product Name : " + cartItem.getProductName());
            System.out.println("product Price : " + cartItem.getPrice());
            System.out.println("product Quantity : " + cartItem.getQuantity());
            System.out.println("product imageUrl : " + cartItem.getImageUrl());

            OrderItem orderItem = new OrderItem();
            orderItem.setOrderId(razorpayOrder.get("id"));
            orderItem.setProductId(1L);
            orderItem.setProductName(cartItem.getProductName());
            orderItem.setPrice(cartItem.getPrice());
            orderItem.setQuantity(cartItem.getQuantity());
            orderItem.setImageUrl(cartItem.getImageUrl());

            orderItemRepository.save(orderItem);
        }


        return ResponseEntity.ok(savedPayment);
    }

}
