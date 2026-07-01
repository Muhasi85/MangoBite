package com.sasi.Mango.Controller;


import jakarta.servlet.http.HttpServletRequest;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.*;

import com.razorpay.RazorpayException;
import com.razorpay.Utils;
import com.sasi.Mango.Dto.CreateOrderDto;
import com.sasi.Mango.Entity.Payment;
import com.sasi.Mango.Entity.User;
import com.sasi.Mango.Repository.PaymentRepository;
import com.sasi.Mango.Repository.UserRepository;
import com.sasi.Mango.Service.EmailService;
import com.sasi.Mango.Service.PaymentServiceImpl;
import com.sasi.Mango.Service.ReceiptEmailService;

import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.concurrent.ConcurrentHashMap;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    @Autowired
    private ReceiptEmailService receiptEmailService;

    @Autowired
    private EmailService emailService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PaymentServiceImpl paymentService;

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    ConcurrentHashMap<String, String> paymentStatus = new ConcurrentHashMap<>();

    @PostMapping("/create-order/{payment_amount}")
    public ResponseEntity<?> createOrder(@PathVariable Long payment_amount, @RequestBody CreateOrderDto cartItems, HttpServletRequest req) throws RazorpayException {
        ResponseEntity<?> res = paymentService.createOrder(payment_amount, cartItems, req);

        return ResponseEntity.ok().body( res );
    }

    @PostMapping("/razorpay/webhook")
    public ResponseEntity<String> handleWebhook(
            @RequestBody byte[] rawBody,
            @RequestHeader("X-Razorpay-Signature") String signature) {

        String payload = new String(rawBody, java.nio.charset.StandardCharsets.UTF_8);
        String secret = "mango@12345";
        System.out.println(" PAYLOAD : ");
        System.out.println(payload);
        System.out.println("SIGNATURE : " + signature);

        try {

            boolean isValid = Utils.verifyWebhookSignature(payload, signature, secret);

            if (!isValid) {
                System.out.println("Invalid signature — payload mismatch");
                return ResponseEntity.status(400).body("Invalid signature");
            }

            JSONObject paymentDetails = new JSONObject(payload);

            String paymentId = paymentDetails.getJSONObject("payload")
                    .getJSONObject("payment")
                    .getJSONObject("entity")
                    .getString("id");

            String orderId = paymentDetails.getJSONObject("payload")
                    .getJSONObject("payment")
                    .getJSONObject("entity")
                    .getString("order_id");


            String status = paymentDetails.getJSONObject("payload")
                    .getJSONObject("payment")
                    .getJSONObject("entity")
                    .getString("status");

            String paymentMethods = paymentDetails.getJSONObject("payload")
                    .getJSONObject("payment")
                    .getJSONObject("entity")
                    .getString("method");

            String paymentDescription = paymentDetails.getJSONObject("payload")
                    .getJSONObject("payment")
                    .getJSONObject("entity")
                    .getString("description");

            long createdAtEpoch = paymentDetails.getLong("created_at");

            String event = paymentDetails.getString("event");
        //    System.out.println(" paymentDetails " + paymentDetails);
       //     System.out.println(" Event : " + event);
            if ("payment.captured".equals(event)){
                System.out.println(event);
                System.out.println(orderId);
                paymentStatus.put(orderId, "SUCCESS");
                Payment findPaymentUser = paymentRepository.findByOrderId(orderId);

                User currentUser = userRepository.findByUserName(findPaymentUser.getUserName()).orElseThrow(
                        ()-> new RuntimeException(" user is not found ...")
                );
                findPaymentUser.setTransactionId(paymentId);
                findPaymentUser.setPaymentType(paymentMethods);

//                LocalDateTime dateTime = findPaymentUser.getTransactionDate();
//                DateTimeFormatter formatter =
//                        DateTimeFormatter.ofPattern("dd MMM yyyy, hh:mm a");
//                String formattedDate = dateTime.format(formatter);
//                String dateStr = findPaymentUser.getTransactionDate()
//                        .format(DateTimeFormatter.ofPattern("dd MMM yyyy, hh:mm a"));


                LocalDateTime createdAt =
                        LocalDateTime.ofInstant(
                                Instant.ofEpochSecond(createdAtEpoch),
                                ZoneId.systemDefault()
                        );

                findPaymentUser.setTransactionDate(createdAt);
                findPaymentUser.setPaymentStatus(event);
                findPaymentUser.setPaymentDescription(paymentDescription);
                paymentRepository.save(findPaymentUser);

                String html = receiptEmailService.generateInvoiceHtml(
                        findPaymentUser.getUserName(),
                        findPaymentUser.getTransactionId(),
                        findPaymentUser.getOrderId(),
                        findPaymentUser.getTransactionDate()
                                .format(DateTimeFormatter.ofPattern("dd MMM yyyy, hh:mm a")),
                        currentUser.getEmail(),
                        "Boat Airdopes 131",
                       findPaymentUser.getPaymentAmount()
                );

                System.out.println("HTML : " + html );

                emailService.sendInvoiceEmail(
                        currentUser.getEmail(),
                        "Your HomeMart Payment Receipt",
                        html
                );


            } else if("order.paid".equals(event)) {
                Payment findPaymentUser = paymentRepository.findByOrderId(orderId);
                findPaymentUser.setOrderStatus(event);
                paymentRepository.save(findPaymentUser);
            }else{
                System.out.println(" Intermediate status : " + status);
            }

            System.out.println(" VALID SIGNATURE RECEIVED ! ");
            return ResponseEntity.ok(" Webhook processed ");

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error");
        }
    }

    @GetMapping("/status/{orderId}")
    public ResponseEntity<?> getPaymentStatus(@PathVariable String orderId){
        Payment findPaymentUser = paymentRepository.findByOrderId(orderId);
        return ResponseEntity.ok(findPaymentUser);
    }


//    @PostMapping("/process")
//    public Payment processPayment(@RequestBody Payment payment) {
//        return paymentService.processPayment(
//                payment.getOrder().getOrderId(),  // pass the order ID from JSON
//                payment.getAmount(),
//                payment.getPaymentMethod(),
//                payment.getTransactionId()
//        );
//    }
//
//     @GetMapping("/{paymentId}")
//    public Payment getPayment(@PathVariable Long paymentId) {
//
//        return paymentService.getPayment(paymentId);
//    }
}
