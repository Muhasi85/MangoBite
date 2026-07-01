package com.sasi.Mango.Service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.sasi.Mango.Entity.Order;
import com.sasi.Mango.Entity.Shipping;
import com.sasi.Mango.Entity.User;
import com.sasi.Mango.Entity.Enum.OrderStatus;
import com.sasi.Mango.Repository.OrderRepository;
import com.sasi.Mango.Repository.ProductRepository;
import com.sasi.Mango.Repository.UserRepository;

import java.util.List;
import java.util.Optional;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Optional<Order> getOrderById(Long id) {
        return orderRepository.findById(id);
    }

    public Order createOrder(Order order) {

        if (order.getUser() != null && order.getUser().getUserId() != null) {
            User user = userRepository.findById(order.getUser().getUserId())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            order.setUser(user);
        }
        if (order.getStatus() == null) {
            order.setStatus(OrderStatus.PENDING);
        }

//        if (order.getItems() != null) {
//            for (OrderItem item : order.getItems()) {
//                Product product = productRepository.findById(item.getProduct().getProductId())
//                        .orElseThrow(() -> new RuntimeException(
//                                "Product not found with ID " + item.getProduct().getProductId()));
//                item.setProduct(product);
//                //item.setOrder(order); // bidirectional link
//            }
//        }

        // 3️⃣ Set shipping
        if (order.getShipping() != null) {
            order.getShipping().setOrder(order);
        }
        if (order.getShipping().getStatus() == null) {
            order.getShipping().setStatus("CREATED");
        }

        // 4️⃣ Save order
        return orderRepository.save(order);
    }

 // ✅ Update an existing order safely
    public Order updateOrder(Long id, Order order) {
        return orderRepository.findById(id).map(existingOrder -> {

            // ===== Update user if provided =====
            if (order.getUser() != null && order.getUser().getUserId() != null) {
                User user = userRepository.findById(order.getUser().getUserId())
                        .orElseThrow(() -> new RuntimeException("User not found"));
                existingOrder.setUser(user);
            }

            // ===== Update order date =====
            if (order.getOrderDate() != null) {
                existingOrder.setOrderDate(order.getOrderDate());
            }

            // ===== Update total =====
            if (order.getTotal() != null) {
                existingOrder.setTotal(order.getTotal());
            }

            // ===== Update order status =====
            if (order.getStatus() != null) {
                existingOrder.setStatus(order.getStatus());
            }

            // ===== Update items safely =====
//            if (order.getItems() != null) {
//                existingOrder.getItems().clear();
//                order.getItems().forEach(item -> {
//                    Product product = productRepository.findById(item.getProduct().getProductId())
//                            .orElseThrow(() -> new RuntimeException(
//                                    "Product not found with ID " + item.getProduct().getProductId()));
//                    item.setProduct(product);
//                    //item.setOrder(existingOrder);
//                    existingOrder.getItems().add(item);
//                });
//            }

            // ===== Update shipping safely =====
            if (order.getShipping() != null) {
                Shipping existingShipping = existingOrder.getShipping();
                if (existingShipping != null) {
                    if (order.getShipping().getAddress() != null)
                        existingShipping.setAddress(order.getShipping().getAddress());

                    if (order.getShipping().getCity() != null)
                        existingShipping.setCity(order.getShipping().getCity());

                    if (order.getShipping().getState() != null)
                        existingShipping.setState(order.getShipping().getState());

                    if (order.getShipping().getPincode() != null)
                        existingShipping.setPincode(order.getShipping().getPincode());

                    if (order.getShipping().getStatus() != null)
                        existingShipping.setStatus(order.getShipping().getStatus());

                    if (order.getShipping().getShippingDate() != null)
                        existingShipping.setShippingDate(order.getShipping().getShippingDate());

                } else {
                    // No shipping exists, create new
                    order.getShipping().setOrder(existingOrder);
                    existingOrder.setShipping(order.getShipping());
                }
            }

            return orderRepository.save(existingOrder);

        }).orElseThrow(() -> new RuntimeException("Order not found with id " + id));
    }



    // ✅ Delete order
    public void deleteOrder(Long id) {
        orderRepository.deleteById(id);
    }
}
