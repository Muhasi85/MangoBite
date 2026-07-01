package com.sasi.Mango.Service;




import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.sasi.Mango.Entity.Shipping;
import com.sasi.Mango.Repository.OrderRepository;
import com.sasi.Mango.Repository.ShippingRepository;

import java.util.List;
import java.util.Optional;

@Service
public class ShippingService {
	@Autowired
    private ShippingRepository shippingRepository;

    @Autowired
	private OrderRepository orderRepository;

    public Shipping createOrUpdateShipping(Long orderId, Shipping shipping) {

        Optional<Shipping> existingShipping =
                shippingRepository.findByOrderOrderId(orderId);

        if (existingShipping.isPresent()) {
            Shipping existing = existingShipping.get();
            existing.setAddress(shipping.getAddress());
            existing.setCity(shipping.getCity());
            existing.setState(shipping.getState());
            existing.setPincode(shipping.getPincode());
            existing.setStatus(shipping.getStatus());
            return shippingRepository.save(existing);
        }

        return shippingRepository.save(shipping);
    }


    // Update existing shipping
    public Shipping updateShipping(Long shippingId, Shipping updatedShipping) {
        return shippingRepository.findById(shippingId).map(shipping -> {
            shipping.setAddress(updatedShipping.getAddress());
            shipping.setCity(updatedShipping.getCity());
            shipping.setState(updatedShipping.getState());
            shipping.setPincode(updatedShipping.getPincode());
            shipping.setStatus(updatedShipping.getStatus());
            shipping.setShippingDate(updatedShipping.getShippingDate());

            // Update linked order if provided
            if (updatedShipping.getOrder() != null && updatedShipping.getOrder().getOrderId() != null) {
                orderRepository.findById(updatedShipping.getOrder().getOrderId())
                        .ifPresent(shipping::setOrder);
            }

            return shippingRepository.save(shipping);
        }).orElseThrow(() -> new RuntimeException("Shipping not found with id " + shippingId));
    }
    // Delete shipping
    public void deleteShipping(Long id) {
        shippingRepository.deleteById(id);
    }
    
    
    
    
    public List<Shipping> getAllShipping() {
        return shippingRepository.findAll();
    }

    public Shipping getShippingById(Long id) {
        return shippingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Shipping not found"));
    }

    public Shipping getShippingByOrderId(Long orderId) {
        return shippingRepository.findByOrderOrderId(orderId)
                .orElseThrow(() -> new RuntimeException("Shipping not found for order"));
    }

}

