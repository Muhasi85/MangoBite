package com.sasi.Mango.Controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.sasi.Mango.Entity.Order;
import com.sasi.Mango.Entity.Shipping;
import com.sasi.Mango.Repository.OrderRepository;
import com.sasi.Mango.Service.ShippingService;

import java.util.List;

@RestController
@RequestMapping("/api/shipping")
public class ShippingController {

    @Autowired
    private ShippingService shippingService;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    public ShippingController(ShippingService shippingService,OrderRepository orderRepository) {
        this.shippingService = shippingService;
        this.orderRepository=orderRepository;
    }

    @PostMapping("/save")
    public Shipping saveOrUpdateShipping(
            @RequestParam Long orderId,
            @RequestBody Shipping shipping) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        shipping.setOrder(order); // ⚡ manually attach order

        return shippingService.createOrUpdateShipping(orderId, shipping);
    }

    @PutMapping("/update/{id}")
    public Shipping updateShipping(@PathVariable Long id, @RequestBody Shipping shipping) {
        return shippingService.updateShipping(id, shipping);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteShipping(@PathVariable Long id) {
        shippingService.deleteShipping(id);
        return ResponseEntity.noContent().build();
    }
    
    
    @GetMapping
    public List<Shipping> getAllShipping() {
        return shippingService.getAllShipping();
    }

    @GetMapping("/{id}")
    public Shipping getShippingById(@PathVariable Long id) {
        return shippingService.getShippingById(id);
    }

    @GetMapping("/order/{orderId}")
    public Shipping getShippingByOrderId(@PathVariable Long orderId) {
        return shippingService.getShippingByOrderId(orderId);
    }
}
