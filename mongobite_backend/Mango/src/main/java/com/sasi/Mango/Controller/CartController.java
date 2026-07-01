package com.sasi.Mango.Controller;

import com.sasi.Mango.Dto.CartItemDto;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.sasi.Mango.Entity.CartItem;
import com.sasi.Mango.Service.CartService;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    @Autowired
    private CartService cartService;

    @PostMapping("/add/{quantity}")
    public ResponseEntity<?> addToCart(@RequestBody List<CartItemDto> cartItem, Long quantity, HttpServletRequest http) {
        return cartService.addToCart(cartItem, quantity, http);
    }


    @GetMapping("/get/{userId}")
    public List<CartItem> viewCart(@PathVariable Long userId) {
        return cartService.viewCart(userId);
    }

   
    @DeleteMapping("/remove/{itemId}")
    public String removeItem(@PathVariable Long itemId) {
        cartService.removeItem(itemId);
        return "Item removed from cart";
    }
}
